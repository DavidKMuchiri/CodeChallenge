import * as mongoose from 'mongoose';

export const UserSchema = new mongoose.Schema({
    userID: String,
    
    username: String,

    name: String,

    githubUrl: String,

    location: String,

    avatarUrl: String,

    imageUrl: String,

    type: []
})
