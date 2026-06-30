import pandas as pd

from database.mysql import get_mysql
from database.mongo import protagonists_collection, heroes_collection, movies_collection


def migrate_protagonists():

    mysql = get_mysql()
    cursor = mysql.cursor()

    cursor.execute("SELECT * FROM PROTAGONISTS")
    protagonists_sql = cursor.fetchall()

    df = pd.DataFrame(protagonists_sql, columns=[
        "id", "role", "participation_date", "hero_id", "movie_id"
    ])

    # 🔥 AUTO MAP FROM MONGO
    heroes = list(heroes_collection.find())
    movies = list(movies_collection.find())

    hero_map = {h["id"]: h["_id"] for h in heroes}
    movie_map = {m["id"]: m["_id"] for m in movies}

    inserted = []

    for _, row in df.iterrows():

        hero_oid = hero_map.get(row["hero_id"])
        movie_oid = movie_map.get(row["movie_id"])

        if not hero_oid or not movie_oid:
            print("Skipping:", row["id"])
            continue

        doc = {
            "id": row["id"],
            "role": row["role"],
            "participation_date": str(row["participation_date"]),
            "HeroId": hero_oid,
            "MovieId": movie_oid
        }

        existing = protagonists_collection.find_one({"id": row["id"]})

        if not existing:
            result = protagonists_collection.insert_one(doc)
            inserted.append(result.inserted_id)

    print("Inserted:", inserted)