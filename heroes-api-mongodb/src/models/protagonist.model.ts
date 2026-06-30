import { Schema, model, Document, Types } from 'mongoose';

// Interface for Protagonist document
export interface IProtagonist extends Document {
  role: string;
  HeroId: Types.ObjectId;
  MovieId: Types.ObjectId;
}

const ProtagonistSchema = new Schema<IProtagonist>(
    {
        role: {
            type: String,
            required: [true, 'The role is required'],
        },
        HeroId: {
            type: Schema.Types.ObjectId,
            ref: 'Hero',
            required: true
        },
        MovieId: {
            type: Schema.Types.ObjectId,
            ref: 'Movie',
            required: true
        },
    },
    {
        collection: 'protagonists'
    }
);

ProtagonistSchema.methods.toJSON = function () {
    const { __v, ...data } = this.toObject();
    return data;
}

export const Protagonist = model<IProtagonist>('Protagonist', ProtagonistSchema);