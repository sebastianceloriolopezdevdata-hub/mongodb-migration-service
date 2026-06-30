import { Router } from "express";
import { check } from "express-validator";

import { validateFields } from "../middlewares/validateFields";
import { existsProtagonistById } from "../helpers/db-validators.mongo";

import {
  getProtagonists,
  getProtagonistsByMovie,
  createProtagonist,
  updateProtagonist,
  deleteProtagonist,
} from "../controllers/protagonist.controller";

const router = Router();

/**
 * GET all protagonists
 */
router.get("/", getProtagonists);

/**
 * GET protagonists by movie
 */
router.get(
  "/movie/:MovieId",
  [
    check("MovieId", "Not a valid Mongo ID").isMongoId(),
  ],
  getProtagonistsByMovie
);

/**
 * CREATE protagonist
 */
router.post(
  "/",
  [
    check("role", "The role is required").notEmpty(),
    check("HeroId", "Not a valid Mongo ID").isMongoId(),
    check("MovieId", "Not a valid Mongo ID").isMongoId(),
    validateFields,
  ],
  createProtagonist
);

/**
 * UPDATE protagonist
 */
router.put(
  "/:id",
  [
    check("id", "Not a valid Mongo ID").isMongoId(),
    check("id").custom(existsProtagonistById),
    validateFields,
  ],
  updateProtagonist
);

/**
 * DELETE protagonist
 */
router.delete(
  "/:id",
  [
    check("id", "Not a valid Mongo ID").isMongoId(),
    check("id").custom(existsProtagonistById),
    validateFields,
  ],
  deleteProtagonist
);

export default router;
