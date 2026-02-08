import { Controller, Get, Post, ValidationPipe, UsePipes, Body, Param, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './dtos/user.dto';
import { AuthGuard } from 'src/auth/guards/auth.guard';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService){}

    @Get()
    @UseGuards(AuthGuard)
    async allUsers(){
        const users = await this.usersService.getAllUser();

        return users
    }

    @Get(':id')
    @UseGuards(AuthGuard)
    async getUserByID(@Param('id') userID: string){
        const user = await this.usersService.findUserByUserID(userID);
        // console.log(user);

        return user;
    }

    @Post('join')
    @UseGuards(AuthGuard)
    @UsePipes(new ValidationPipe())
    async joinUser(@Body() user: User){
        const results = await this.usersService.join(user);

        return results;
    }
}
