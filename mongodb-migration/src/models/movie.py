class Movie:


    def __init__(
        self,
        id: int,
        name: str
    ):

        self.id = id
        self.name = name



    def toDBCollection(self):

        return {

            "id": self.id,
            "name": self.name

        }



    def __str__(self):

        return (
            f"Id: {self.id} - "
            f"Name: {self.name}"
        )