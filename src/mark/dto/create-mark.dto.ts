import { IsString, IsNotEmpty, IsNumber, IsBoolean, IsOptional, MaxLength } from 'class-validator';

export class CreateMarkDto {
    @IsString()
    @MaxLength(30)
    @IsNotEmpty()
    name: string;

    @IsString()
    @MaxLength(255)
    @IsOptional()
    url_logo?: string;
}