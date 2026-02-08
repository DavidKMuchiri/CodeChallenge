import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { v2, UploadApiOptions } from 'cloudinary';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Challenge, Solution } from './dtos/challenge.dto';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class ChallengesService {
    constructor(@InjectModel('Challenge') private readonly challengeModel: Model<Challenge>, 
    @InjectModel('Solution') private readonly solutionModel: Model<Solution>,
    private readonly usersService: UsersService){}


    // Not case sensitive
    async findChallengeByName(name: string){
        const regex = new RegExp(`^${name}$`, "i");

        const existingChallenge = await this.challengeModel.findOne({name: { $regex: regex }});

        return existingChallenge;
    }

    async searchChallengesByName(name: string){
        const regex = new RegExp(name, "i");

        const existingChallenges = await this.challengeModel.find({name: { $regex: regex }}, {name: 1, _id: 0});

        return existingChallenges;
    }

    
    async createChallenge(body: Challenge){
        let currentDate = new Date();
        const existingChallenge = await this.findChallengeByName(body.name);

        if(existingChallenge){
            throw new HttpException("Challenge already exists", HttpStatus.BAD_REQUEST);
        }

        if(body.languages.length < 1){
            throw new HttpException("Challenges cannot lack languages", HttpStatus.BAD_REQUEST);
        }

        body.createdAt = currentDate;
        body.updatedAt = currentDate;

        const newChallenge = new this.challengeModel(body);

        const result = await newChallenge.save();
        
        return result;
    }

    async getSomeChallenges(the_number: number){
        if(the_number < 1){
            the_number = 1;
        }
        const existingChallenges = await this.challengeModel.find({}, {name: 1, _id: 0}).limit(the_number);

        return existingChallenges;
    }
    async addSolution(body: Solution){
        let currentDate = new Date();
        const existingChallenge = await this.findChallengeByName(body.challengeName);

        const existingUser = await this.usersService.findUserByUserID(body.contributer);

        if(!existingChallenge){
            throw new HttpException("Challenge does not exists", HttpStatus.NOT_FOUND);
        }else if((existingChallenge.languages.join("") !== Object.keys(body.code).join("")) && !existingChallenge.languages.includes("Any")){
            throw new HttpException("Languages do not match", HttpStatus.BAD_REQUEST);
        }else if(!existingUser){
            throw new HttpException("No such user", HttpStatus.BAD_REQUEST);
        }

        body.createdAt = currentDate;
        body.updatedAt = currentDate;

        if(!body.imageURL){
            body.imageURL = "https://res.cloudinary.com/dvpmrlfnu/image/upload/v1698498154/coding1_hg8yia.jpg"
        }

        const newSolution = new this.solutionModel(body);

        const results = await newSolution.save();

        return results;
    }

    async findSolutionById(solutionId: string){
        const existingSolution = await this.solutionModel.findOne({_id: solutionId});

        return existingSolution;
    }


    async updateSolution(solutionId: string, updatedBody: Solution){
        let currentDate = new Date();
        const existingSolution = await this.findSolutionById(solutionId);

        if(!existingSolution){
            throw new HttpException("No such solution", HttpStatus.BAD_REQUEST);
        }

        updatedBody.updatedAt = currentDate;

        const updatedSolution = await this.solutionModel.findOneAndUpdate({_id: solutionId}, updatedBody, {new: true});

        return updatedSolution;

    }

    async getAllSolutions(challengeName: string){
        const allChallengeSolutions = await this.solutionModel.find({challengeName: challengeName}, {code: 1, imageURL: 1, contributer: 1})
        const finalArray = {solutions: [], contributers: {}};
        
        for(let counter = 0; counter < allChallengeSolutions.length; counter++){
            const currentSolution = allChallengeSolutions[counter];

            const user = await this.usersService.findUserByUserID(currentSolution.contributer);

            if(!user){
                throw new HttpException("Solution has no user", HttpStatus.BAD_REQUEST);
            }
    
            finalArray.solutions.push({id: currentSolution.id, imageURL: currentSolution.imageURL , contributer: currentSolution.contributer, code: currentSolution.code, username: user.username})

            finalArray.contributers[user.userID] = user.imageUrl;
        }
        
        return finalArray
    }


    async getChallenges(limit: number){
        let skip = limit - 5;
        let interval = 5

        const allChallenges = await this.challengeModel.find().sort({ createdAt: -1 }).skip(skip).limit(interval).exec();
        const finalArray = [];

        for(let counter = 0; counter < allChallenges.length; counter++){
            const currentChallenge = allChallenges[counter];
            const challengeSolutions = await this.getAllSolutions(currentChallenge.name);

            finalArray.push({name: currentChallenge.name, description: currentChallenge.description, languages: currentChallenge.languages, solutions: challengeSolutions.solutions, contributers: challengeSolutions.contributers});
        }

        return finalArray;
    }

    //Used by the search page to get a particular challenge and its solutions
    async getChallengeDetails(challengeName: string){
        const existingChallenge = await this.findChallengeByName(challengeName);

        if(!existingChallenge){
            return []
        }

        const finalArray = [];
        const challengeSolutions = await this.getAllSolutions(existingChallenge.name);
        finalArray.push({name: existingChallenge.name, description: existingChallenge.description, languages: existingChallenge.languages, solutions: challengeSolutions.solutions, contributers: challengeSolutions.contributers});

        return finalArray;
    }
    
    async v2Upload(image: string){
        // console.log(image);
        const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY;
        const CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET;

        const options : UploadApiOptions = {
            overwrite: true,
            invalidate: true,
            reource_type: "auto",

        };


        v2.config({
            cloud_name: process.env.CLOUD_NAME,
            api_key: CLOUDINARY_API_KEY,
            api_secret: CLOUDINARY_API_SECRET
        });


        return new Promise((resolve, reject) =>{
            v2.uploader.upload(image, options, (error, result) =>{
                if(result && result.secure_url){
                    // console.log(result.secure_url);
                    return resolve(result.secure_url);
                }

                // console.log(error.message);
                return reject({message: error.message});
            });
        });

    }
}
