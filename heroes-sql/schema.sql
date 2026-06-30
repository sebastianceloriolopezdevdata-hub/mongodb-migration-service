-- CREATE TABLES
CREATE TABLE MOVIES (
    id INTEGER PRIMARY KEY,
    name VARCHAR(30)
);

CREATE TABLE HEROES (
    id INTEGER PRIMARY KEY,
    name VARCHAR(30),
    bio TEXT,
    image VARCHAR(250),
    appearance DATE,
    house VARCHAR(20)
);

-- UNIQUE INDEX FOR HERO NAME
CREATE UNIQUE INDEX heroes_name_unique 
ON HEROES(name);

-- MANY TO MANY RELATION BETWEEN HEROES AND MOVIES
CREATE TABLE PROTAGONISTS (
    id INTEGER PRIMARY KEY,
    role TEXT,
    participation_date DATE,
    hero_id INTEGER,
    movie_id INTEGER,
    CONSTRAINT protagonists_hero_fk 
        FOREIGN KEY (hero_id)
        REFERENCES HEROES(id),
    CONSTRAINT protagonists_movie_fk 
        FOREIGN KEY (movie_id)
        REFERENCES MOVIES(id)
);