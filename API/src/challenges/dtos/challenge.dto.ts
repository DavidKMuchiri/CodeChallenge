import { IsNotEmpty, IsEmail} from "class-validator";


export class Challenge{
    id?: string;

    @IsNotEmpty()
    name: string;

    @IsNotEmpty()
    description: string;

    @IsNotEmpty()
    languages: string[];

    createdAt: Date;

    updatedAt: Date;
}


export class Solution{
    id? : string;

    @IsNotEmpty()
    contributer: string;

    @IsNotEmpty()
    challengeName: string;

    imageURL: string;

    @IsNotEmpty()
    code: { [language: string]: string };

    createdAt: Date;

    updatedAt: Date;
}

// class cod