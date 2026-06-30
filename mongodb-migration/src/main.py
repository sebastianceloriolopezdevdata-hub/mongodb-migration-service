from services.migrate_movies import migrate_movies
from services.migrate_protagonist import migrate_protagonists
from services.migrate_hero import migrate_heroes

if __name__ == "__main__":
    migrate_movies()
    migrate_heroes()
    migrate_protagonists()
    