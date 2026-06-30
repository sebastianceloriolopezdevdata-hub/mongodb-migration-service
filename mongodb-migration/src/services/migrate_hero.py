import pandas as pd

from database.mysql import get_mysql

from database.mongo import heroes_collection

from models.hero import Hero



def migrate_heroes():


    mysql = get_mysql()

    cursor = mysql.cursor()



    # Get heroes from SQL database

    cursor.execute(
        "SELECT * FROM HEROES"
    )


    heroes_sql = cursor.fetchall()



    # Convert SQL data into DataFrame

    df_heroes = pd.DataFrame(

        heroes_sql,

        columns=[

            "id",
            "name",
            "bio",
            "image",
            "appearance",
            "house"

        ]

    )



    print(df_heroes)



    hero_list = []



    # DataFrame rows -> Hero objects

    for _, row in df_heroes.iterrows():


        hero = Hero(

            row["id"],
            row["name"],
            row["bio"],
            row["image"],
            row["appearance"],
            row["house"]

        )


        hero_list.append(hero)



    inserted_heroes = []



    # Hero objects -> MongoDB

    for hero in hero_list:


        existing_hero = heroes_collection.find_one(

            {
                "name": hero.name
            }

        )



        if existing_hero:


            print(

                "Hero already exists in MongoDB:",
                existing_hero["_id"]

            )


        else:


            result = heroes_collection.insert_one(

                hero.toDBCollection()

            )


            inserted_heroes.append(

                result.inserted_id

            )



    print(

        "Inserted heroes:",

        inserted_heroes

    )