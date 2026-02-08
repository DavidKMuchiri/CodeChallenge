import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './dtos/user.dto';

@Injectable()
export class UsersService {
    constructor(@InjectModel('User') private readonly userModel: Model<User>){}

    async getAllUser(){
        const allUsers = await this.userModel.find();

        return allUsers;
    }

    async registerUser(body: User){
        const newUser = new this.userModel(body);

        const results = await newUser.save();

        return results;
    }

    async findUserByUserID(userID: string){
        const existingUser = await this.userModel.findOne({userID: userID});

        return existingUser;
    }


    async updateUser(userID: string, body: User){
        const updatedUser = await this.userModel.findOneAndUpdate({userID: userID}, body, {new: true})

        return updatedUser;
    }

    async join(body: User){
        const existingUser = await this.findUserByUserID(body.userID);

        if(!existingUser){
            body.type = ["guest"];
            body.imageUrl = body.avatarUrl;
            const newUser = await this.registerUser(body);

            return newUser;
        }else{
            body.type = existingUser.type;
            body.imageUrl = existingUser.imageUrl;
            const updatedUser = await this.updateUser(body.userID, body);

            return updatedUser;
        }

    }
}
