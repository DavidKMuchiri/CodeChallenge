import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import axios from 'axios';
import { User } from 'src/users/dtos/user.dto';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
    constructor(private readonly jwtService: JwtService,
        private readonly usersService: UsersService){}
    async getAccessToken (code: string){
        const params = `?client_id=${process.env.CLIENT_ID}&client_secret=${process.env.CLIENT_SECRET}&code=${code}`;
        // const fetch = (...args) =>
        //     import('node-fetch').then(({default: fetch}) => fetch(...args));
        // console.log("req.query.code", req.query.code);
        const reponse = await axios.post(`https://github.com/login/oauth/access_token${params}`, null, {
            headers: {
                "Accept": "application/json",
                'Content-Type': 'application/json',
            },
        }).then(res => {
            return res.data;
        }).catch(err => {
            // console.log(err.response.data)
            // return err.response.data;
            throw new HttpException("Error getting github access token", HttpStatus.BAD_REQUEST)
        })

        return reponse;
    }
    
    // getUserData
    // access token is going to be passed in as an Authorization header
    async getUserData(authorization: string){
        // console.log(authorization)// bearer ACCESSTOKEN
        const response = await axios.get("https://api.github.com/user", {
            headers: {
                "Authorization" : authorization // bearer ACCESSTOKEN
            }
        }).then(response => { return response.data})
        .catch(err => {
            // console.log(err)
            throw new HttpException("Error getting github user", HttpStatus.BAD_REQUEST)
        })

        let userDataToStore: User = {
            username: response["login"],
            userID: response["id"],
            name: response["name"],
            imageUrl: "",
            githubUrl: response["html_url"],
            location: response["location"],
            avatarUrl: response["avatar_url"],
            type: []
        }

        const results = await this.usersService.join(userDataToStore);

        const payload = { sub: results.username, userID: results.userID, type: results.type};

        return {
            access_token: await this.jwtService.signAsync(payload),
            userID: results.userID
        };

    }
}
