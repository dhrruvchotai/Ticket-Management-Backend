import {IsEmail, IsEnum, IsNotEmpty, IsNumber, IsString} from "class-validator";

export enum Role{
    MANAGER,
    SUPPORT,
    USER
}

export class CreateUserDto {
    @IsString()
    name:string

    @IsEmail()
    email:string

    @IsString()
    @IsNotEmpty()
    password:string

    @IsEnum(Role,{
        message:"Please enter valid role"
    })
    role:Role
}