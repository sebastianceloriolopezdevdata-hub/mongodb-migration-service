import pymysql


def get_mysql():

    conn = pymysql.connect(
        host="localhost",
        user="admin",
        password="heroes123",
        port=3306,
        database="heroes_db"
    )

    return conn