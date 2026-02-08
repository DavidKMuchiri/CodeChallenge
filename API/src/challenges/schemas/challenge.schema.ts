import * as mongoose from 'mongoose';

export const ChallengeSchema = new mongoose.Schema({
    name: String,

    description: String,

    languages: [String],

    createdAt: Date,

    updatedAt: Date,


})


export const SolutionSchema = new mongoose.Schema({
    contributer: String,

    challengeName: String,

    imageURL: String,

    code: {},

    createdAt: Date,

    updatedAt: Date,
})

