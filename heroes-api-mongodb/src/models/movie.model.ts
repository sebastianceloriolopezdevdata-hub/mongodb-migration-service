import { Schema, model, Document } from 'mongoose';

// Interface for Movie document
export interface IMovie extends Document {
  name: string;
}

const MovieSchema = new Schema<IMovie>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      unique: true,
    },
  },
  {
    collection: 'movies',
  }
);

// Remove __v from response
MovieSchema.methods.toJSON = function () {
  const { __v, ...data } = this.toObject();
  return data;
};

export const Movie = model<IMovie>('Movie', MovieSchema);