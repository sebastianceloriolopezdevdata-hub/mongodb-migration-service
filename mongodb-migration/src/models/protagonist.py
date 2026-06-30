class Protagonist:


    def __init__(
        self,
        id: int,
        role: str,
        participation_date,
        hero_id: int,
        movie_id: int
    ):

        self.id = id
        self.role = role
        self.participation_date = participation_date
        self.hero_id = hero_id
        self.movie_id = movie_id



    def toDBCollection(self):


        date_str = (

            self.participation_date.isoformat()

            if self.participation_date

            else None

        )


        return {

            "id": self.id,
            "role": self.role,
            "participation_date": date_str,
            "hero_id": self.hero_id,
            "movie_id": self.movie_id

        }



    def __str__(self):

        return (

            f"Id: {self.id} - "
            f"Role: {self.role} - "
            f"Hero: {self.hero_id} - "
            f"Movie: {self.movie_id}"

        )