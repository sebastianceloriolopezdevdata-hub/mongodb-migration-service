import { Router } from "express";
import { check } from "express-validator";

import { validateFields } from "../middlewares/validateFields";
import { existsHeroById } from "../helpers/db-validators.mongo";

import {
  getHeroes,
  getHeroById,
  createHero,
  updateHero,
  deleteHero,
} from "../controllers/heroes.controller";

const router = Router();

/**
 * GET all heroes
 */
router.get("/", getHeroes);

/**
 * GET hero by ID
 */
router.get(
  "/:id",
  [
    check("id", "Not a valid Mongo ID").isMongoId(),
    check("id").custom(existsHeroById),
    validateFields,
  ],
  getHeroById
);

/**
 * CREATE hero
 */
router.post(
  "/",
  [
    validateFields,
  ],
  createHero
);

/**
 * UPDATE hero
 */
router.put(
  "/:id",
  [
    check("id", "Not a valid Mongo ID").isMongoId(),
    check("id").custom(existsHeroById),
    validateFields,
  ],
  updateHero
);

/**
 * DELETE hero
 */
router.delete(
  "/:id",
  [
    check("id", "Not a valid Mongo ID").isMongoId(),
    check("id").custom(existsHeroById),
    validateFields,
  ],
  deleteHero
);

export default router;