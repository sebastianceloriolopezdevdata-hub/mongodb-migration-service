import { Schema, model, Document } from "mongoose";

// Define the interface for the Hero document
export interface IHero extends Document {
  id?: string;
  name: string;
  bio: string;
  image: string;
  appearance: Date;
  house: string;
}

const HeroSchema = new Schema<IHero>(
  {
    id: {
      type: String,
    },

    name: {
      type: String,
      required: [true, "The name is required"],
      unique: true,
    },

    bio: {
      type: String,
      required: [true, "The biography is required"],
    },

    image: {
      type: String,
      required: [true, "The image is required"],
    },

    appearance: {
      type: Date,
      required: [true, "The appearance date is required"],
    },

    house: {
      type: String,
      required: [true, "The house is required"],
    },
  },
  {
    // Point the model to the collection
    collection: "heroes",
  }
);

// Remove __v from the response
HeroSchema.methods.toJSON = function (): Partial<IHero> {
  const { __v, ...data } = this.toObject();
  return data;
};

// Create and export the model
export const Hero = model<IHero>("Hero", HeroSchema);