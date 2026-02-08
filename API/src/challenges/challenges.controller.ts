import { Controller, Post, Body, ValidationPipe, UsePipes, Put, Param, Get, UseGuards, ParseIntPipe, HttpException, HttpStatus } from '@nestjs/common';
import { ChallengesService } from './challenges.service';
import { Challenge, Solution } from './dtos/challenge.dto';
import { AuthGuard } from 'src/auth/guards/auth.guard';

@Controller('challenges')
export class ChallengesController {
    constructor(private readonly challengesService : ChallengesService){}

    @Get(":number")
    @UseGuards(AuthGuard)
    async allChallenges(@Param("number", ParseIntPipe) number_of_challenges: number){
        const challenges = await this.challengesService.getChallenges(number_of_challenges);

        return challenges;
    }

    @Get("some/:number")
    async someChallenges(@Param("number", ParseIntPipe) number_of_challenges: number){
        const challenges = await this.challengesService.getSomeChallenges(number_of_challenges);

        return challenges
    }

    @Get("details/:challengeName")
    @UseGuards(AuthGuard)
    async singleChallenge(@Param("challengeName") challengeName: string){
        const challengeDetails = await this.challengesService.getChallengeDetails(challengeName);

        return challengeDetails;
    }
    

    @Get("search/:challengeName")
    @UseGuards(AuthGuard)
    async searchedChallenge(@Param("challengeName") challengeName: string){
        const challenges = await this.challengesService.searchChallengesByName(challengeName);   

        return challenges;
    }

    @Post('createChallenge')
    @UseGuards(AuthGuard)
    @UsePipes(new ValidationPipe())
    async newChallenge(@Body() challenge: Challenge){
        const results = await this.challengesService.createChallenge(challenge);

        return results;
    }
    @Post('addSolution')
    @UseGuards(AuthGuard)
    @UsePipes(new ValidationPipe())
    async newSolution(@Body() solution: Solution){
        const results = await this.challengesService.addSolution(solution);

        return results;
    }

    @Put('updateSolution/:id')
    @UseGuards(AuthGuard)
    @UsePipes(new ValidationPipe())
    async updateSolution(@Param('id') solutionId : string, @Body() changes: Solution){
        const results = await this.challengesService.updateSolution(solutionId, changes);

        return results;
    }

    @Post('uploadImage')
    @UseGuards(AuthGuard)
    async uploadImage(@Body('image') image: string){
        try {
            const url = await this.challengesService.v2Upload(image);
            return { url };
        } catch (error) {
            throw new HttpException('Image upload failed', HttpStatus.BAD_REQUEST);
        }
    }

}
