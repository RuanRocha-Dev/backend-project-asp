import { IsString, IsNotEmpty, IsNumber, IsBoolean, IsOptional, MaxLength } from 'class-validator';

export class CreateProductDto {
    @IsNumber()
    @IsNotEmpty()
    id_mark: number

    @IsString()
    @MaxLength(50)
    @IsNotEmpty()
    name: string;

    @IsNumber()
    @IsOptional()
    stock?: number;

    @IsString()
    @IsOptional()
    mark?: string;

    @IsString()
    @MaxLength(150)
    @IsOptional()
    description?: string;

    @IsBoolean()
    @IsOptional()
    status?: boolean;
}