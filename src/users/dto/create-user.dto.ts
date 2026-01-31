import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CreateUserDto {
    @IsString({message : 'Le nom doit etre une chaine de caractere'})
    @IsNotEmpty({message : 'Le nom est requis'})
    @MinLength(2, {message : 'Le nom doit contenir au moins 2 caracteres'}) 
    @MaxLength(50, {message : 'Le nom doit contenir au plus 50 caracteres'})
    name: string;
    @IsEmail({}, {message : 'L\'email doit etre une adresse email valide'})
    @IsNotEmpty({message : 'L\'email est requis'})
    email: string;
    @IsOptional()
    @IsEnum(['admin', 'user'], {message : 'Le role doit etre admin ou user'})
    role: 'admin' | 'user';
}