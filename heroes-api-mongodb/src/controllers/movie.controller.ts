import { Request, Response } from "express";
import { Movie } from "../models/movie.model";


/**
 * GET all movies
 */
export const getMovies = async (
  req: Request,
  res: Response
): Promise<void> => {

  const { limit = 5, from = 0 } = req.query;

  try {

    const [count, movies] = await Promise.all([

      Movie.countDocuments(),

      Movie.find({})
        .skip(Number(from))
        .limit(Number(limit))
        .sort({ name: 1 }),

    ]);


    res.status(200).json({
      ok: true,
      count,
      movies,
    });


  } catch (error) {

    res.status(500).json({
      ok: false,
      message: "Internal server error",
      error,
    });

  }

};




/**
 * GET movie by ID
 */
export const getMovieById = async (
  req: Request,
  res: Response
): Promise<void> => {


  const { id } = req.params;


  try {

    const movie = await Movie.findById(id);


    res.status(200).json({
      ok: true,
      movie,
    });


  } catch (error) {

    res.status(500).json({
      ok: false,
      message: "Internal server error",
      error,
    });

  }

};





/**
 * CREATE movie
 */
export const createMovie = async (
  req: Request,
  res: Response
): Promise<void> => {


  const { name } = req.body;


  try {


    const movieExists = await Movie.findOne({ name });


    if (movieExists) {

      res.status(400).json({
        ok: false,
        message: `Movie ${name} already exists`,
      });

      return;
    }


    const movie = new Movie({
      name,
    });


    await movie.save();


    res.status(201).json({

      ok: true,
      message: "Movie created successfully",
      movie,

    });



  } catch (error) {


    res.status(500).json({

      ok: false,
      message: "Internal server error",
      error,

    });


  }

};






/**
 * UPDATE movie
 */
export const updateMovie = async (
  req: Request,
  res: Response
): Promise<void> => {


  const { id } = req.params;

  const data = req.body;


  try {


    const movie = await Movie.findByIdAndUpdate(
      id,
      data,
      {
        new: true,
      }
    );


    res.status(200).json({

      ok: true,
      message: "Movie updated successfully",
      movie,

    });



  } catch(error) {


    res.status(500).json({

      ok: false,
      message: "Internal server error",
      error,

    });


  }

};






/**
 * DELETE movie
 */
export const deleteMovie = async (
  req: Request,
  res: Response
): Promise<void> => {


  const { id } = req.params;


  try {


    const movie = await Movie.findByIdAndDelete(id);


    res.status(200).json({

      ok: true,
      message: "Movie deleted successfully",
      movie,

    });



  } catch(error) {


    res.status(500).json({

      ok: false,
      message: "Internal server error",
      error,

    });


  }

};