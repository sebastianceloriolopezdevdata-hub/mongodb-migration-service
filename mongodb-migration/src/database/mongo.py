from pymongo import MongoClient


def get_mongo():

    client = MongoClient(
        "mongodb://admin:admin123@localhost:27017/heroesdb?authSource=admin"
    )

    database = client["heroesdb"]

    return database



database = get_mongo()


heroes_collection = database["heroes"]

movies_collection = database["movies"]

protagonists_collection = database["protagonists"]
