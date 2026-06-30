import { Router } from "express";
import { check } from "express-validator";

import { validateFields } from "../middlewares/validateFields";
import { existsMovieById } from "../helpers/db-validators.mongo";

import {
  getMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
} from "../controllers/movie.controller";


const router = Router();


// GET all movies
router.get(
  "/",
  getMovies
);



// GET movie by ID
router.get(
  "/:id",

  [
    check(
      "id",
      "Not a valid Mongo ID"
    ).isMongoId(),

    check("id").custom(existsMovieById),

    validateFields,
  ],

  getMovieById
);




// CREATE movie
router.post(
  "/",

  [
    validateFields
  ],

  createMovie
);





// UPDATE movie
router.put(
  "/:id",

  [
    check(
      "id",
      "Not a valid Mongo ID"
    ).isMongoId(),

    check("id").custom(existsMovieById),

    validateFields,
  ],

  updateMovie
);





// DELETE movie
router.delete(
  "/:id",

  [
    check(
      "id",
      "Not a valid Mongo ID"
    ).isMongoId(),

    check("id").custom(existsMovieById),

    validateFields,
  ],

  deleteMovie
);



export default router;