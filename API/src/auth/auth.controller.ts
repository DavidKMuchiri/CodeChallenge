import { Controller, Get, Query, Req} from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService){}

    @Get('getGithubToken')
    async accessToken(@Query('code') code : string){
        const token = await this.authService.getAccessToken(code);
        // console.log("hello", token);

        return token;
    }

    @Get('getUserData')
    async userData(@Req() request : any){
        // console.log("request", request.headers.authorization)
        const data = await this.authService.getUserData(request.headers.authorization);

        return data;
    }
}
