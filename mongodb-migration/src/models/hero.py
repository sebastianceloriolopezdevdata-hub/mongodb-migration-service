class Hero:

    def __init__(
        self,
        id: int,
        name: str,
        bio: str,
        image: str,
        appearance,
        house: str
    ):

        self.id = id
        self.name = name
        self.bio = bio
        self.image = image
        self.appearance = appearance
        self.house = house


    def toDBCollection(self):

        appearance_str = (
            self.appearance.isoformat()
            if self.appearance
            else None
        )


        return {

            "id": self.id,
            "name": self.name,
            "bio": self.bio,
            "image": self.image,
            "appearance": appearance_str,
            "house": self.house

        }


    def __str__(self):

        return (
            f"Id: {self.id} - "
            f"Name: {self.name} - "
            f"Bio: {self.bio} - "
            f"Image: {self.image} - "
            f"Appearance: {self.appearance} - "
            f"House: {self.house}"
        )