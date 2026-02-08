import { IsNotEmpty, IsString, IsEmpty } from "class-validator";

export class User{
    id? : string;

    @IsString()
    userID: string

    @IsNotEmpty()
    username: string;

    name: string;

    @IsNotEmpty()
    githubUrl: string;

    @IsNotEmpty()
    location: string;

    @IsNotEmpty()
    avatarUrl: string;

    imageUrl: string;

    @IsEmpty()
    type: string[];
}