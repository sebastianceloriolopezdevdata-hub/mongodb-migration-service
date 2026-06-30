import { Hero } from "../models/heroes.model";

import { Movie } from "../models/movie.model";

import { Protagonist } from "../models/protagonist.model";

/**
 * Hero validation
 */
export const existsHeroById = async (id: string): Promise<void> => {
  // Verify if the hero exists
  const heroExists = await Hero.findById(id);

  if (!heroExists) {
    throw new Error(`The id does not exist ${id}`);
  }
};



/**
 * Check if movie exists by ID
 */
export const existsMovieById = async (
  id: string
): Promise<void> => {

  const movieExists = await Movie.findById(id);


  if (!movieExists) {

    throw new Error(
      `Movie with id ${id} does not exist`
    );

  }

};

/**
 * Check if protagonist exists by ID
 */
export const existsProtagonistById = async (
  id: string
): Promise<void> => {
  const protagonistExists = await Protagonist.findById(id);

  if (!protagonistExists) {
    throw new Error(`Protagonist with id ${id} does not exist`);
  }
};