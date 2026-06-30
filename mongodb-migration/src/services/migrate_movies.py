import pandas as pd

from database.mysql import get_mysql

from database.mongo import movies_collection

from models.movie import Movie



def migrate_movies():


    mysql = get_mysql()

    cursor = mysql.cursor()



    # Get movies from SQL database

    cursor.execute(
        "SELECT * FROM MOVIES"
    )


    movies_sql = cursor.fetchall()



    df_movies = pd.DataFrame(

        movies_sql,

        columns=[
            "id",
            "name"
        ]

    )



    print(df_movies)



    movie_list = []



    # DataFrame rows -> Movie objects

    for _, row in df_movies.iterrows():


        movie = Movie(

            row["id"],

            row["name"]

        )


        movie_list.append(movie)



    inserted_movies = []



    # Movie objects -> MongoDB

    for movie in movie_list:


        existing_movie = movies_collection.find_one(

            {
                "name": movie.name
            }

        )



        if existing_movie:


            print(
                "Movie already exists in MongoDB:",
                existing_movie["_id"]
            )


        else:


            result = movies_collection.insert_one(

                movie.toDBCollection()

            )


            inserted_movies.append(

                result.inserted_id

            )



    print(
        "Inserted movies:",
        inserted_movies
    )