import { Request, Response } from "express";
import { Protagonist } from "../models/protagonist.model";
import { Types } from "mongoose";

/**
 * GET all protagonists
 */
export const getProtagonists = async (
  _req: Request,
  res: Response
): Promise<void> => {


  try {


    const [count, protagonists] = await Promise.all([


      Protagonist.countDocuments(),


      Protagonist.find()

        .populate("HeroId", "name")

        .populate("MovieId", "name"),


    ]);



    res.status(200).json({

      ok: true,

      count,

      protagonists,

    });



  } catch (error) {


    res.status(500).json({

      ok:false,

      message:"Internal server error",

      error,

    });


  }


};







/**
 * GET protagonists by movie
 */
export const getProtagonistsByMovie = async (

  req: Request,

  res: Response

): Promise<void> => {



  const MovieId = req.params.MovieId as string;



  try {



    const query = {

      MovieId: new Types.ObjectId(MovieId),

    };




    const [count, protagonists] = await Promise.all([



      Protagonist.countDocuments(query),



      Protagonist.find(query)

        .populate("HeroId", "name")

        .populate("MovieId", "name"),



    ]);




    res.status(200).json({


      ok:true,

      count,

      protagonists,


    });





  } catch(error) {



    res.status(500).json({


      ok:false,

      message:"Internal server error",

      error,


    });



  }


};

/**
 * CREATE a new protagonist
 */
export const createProtagonist = async (
  req: Request,
  res: Response
): Promise<void> => {
  const body = req.body;

  try {
    const protagonistDB = await Protagonist.findOne({ role: body.role });

    if (protagonistDB) {
      res.status(400).json({
        ok: false,
        message: `The protagonist with role "${body.role}" already exists`,
      });
      return;
    }

    const protagonist = new Protagonist(body);
    await protagonist.save();

    res.status(201).json({
      ok: true,
      message: "Protagonist created successfully",
      protagonist,
    });
  } catch (error) {
    console.error("ERROR_CREATE:", error);
    res.status(500).json({
      ok: false,
      message: "Error creating protagonist",
      error,
    });
  }
};

/**
 * UPDATE a protagonist by ID
 */
export const updateProtagonist = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { id } = req.params;
  const data = req.body;

  try {
    const protagonist = await Protagonist.findByIdAndUpdate(id, data, {
      new: true,
    }).populate("HeroId", "name").populate("MovieId", "name");

    if (!protagonist) {
      res.status(404).json({
        ok: false,
        message: "Protagonist not found",
      });
      return;
    }

    res.status(200).json({
      ok: true,
      message: "Protagonist updated successfully",
      protagonist,
    });
  } catch (error) {
    console.error("ERROR_UPDATE:", error);
    res.status(500).json({
      ok: false,
      message: "Error updating protagonist",
      error,
    });
  }
};

/**
 * DELETE a protagonist by ID
 */
export const deleteProtagonist = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { id } = req.params;

  try {
    const protagonist = await Protagonist.findByIdAndDelete(id);

    if (!protagonist) {
      res.status(404).json({
        ok: false,
        message: "Protagonist not found",
      });
      return;
    }

    res.status(200).json({
      ok: true,
      message: "Protagonist deleted successfully",
      protagonist,
    });
  } catch (error) {
    console.error("ERROR_DELETE:", error);
    res.status(500).json({
      ok: false,
      message: "Error deleting protagonist",
      error,
    });
  }
};