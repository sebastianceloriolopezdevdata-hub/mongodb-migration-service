import { Request, Response } from "express";
import { Hero } from "../models/heroes.model";

/**
 * Get all heroes
 */
export const getHeroes = async (req: Request, res: Response) => {
  const { limit = 5, from = 0 } = req.query;

  try {
    const [count, heroes] = await Promise.all([
      Hero.countDocuments(),
      Hero.find({})
        .skip(Number(from))
        .limit(Number(limit))
        .sort({ name: 1 }),
    ]);

    return res.json({
      ok: true,
      count,
      heroes,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error,
    });
  }
};

/**
 * Get hero by ID
 */
export const getHeroById = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const hero = await Hero.findById(id);

    if (!hero) {
      return res.status(404).json({
        ok: false,
        message: "Hero not found",
      });
    }

    return res.json({
      ok: true,
      hero,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error,
    });
  }
};

/**
 * Create hero
 */
export const createHero = async (req: Request, res: Response) => {
  const body = req.body;

  try {
    const heroDB = await Hero.findOne({ name: body.name });

    if (heroDB) {
      return res.status(400).json({
        ok: false,
        message: `Hero ${body.name} already exists`,
      });
    }

    const hero = new Hero(body);
    await hero.save();

    return res.status(201).json({
      ok: true,
      message: "Hero created",
      hero,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: "Error creating hero",
      error,
    });
  }
};

/**
 * Update hero
 */
export const updateHero = async (req: Request, res: Response) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const hero = await Hero.findByIdAndUpdate(id, data, {
      new: true,
    });

    if (!hero) {
      return res.status(404).json({
        ok: false,
        message: "Hero not found",
      });
    }

    return res.json({
      ok: true,
      message: "Hero updated",
      hero,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error,
    });
  }
};

/**
 * Delete hero
 */
export const deleteHero = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const heroDeleted = await Hero.findByIdAndDelete(id);

    if (!heroDeleted) {
      return res.status(404).json({
        ok: false,
        message: "Hero not found",
      });
    }

    return res.json({
      ok: true,
      message: "Hero deleted",
      hero: heroDeleted,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error,
    });
  }
};