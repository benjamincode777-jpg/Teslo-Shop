import { IsArray, IsIn, IsInt, IsNumber, IsOptional, IsPositive, IsString, MinLength } from "class-validator"


export class CreateProductDto {

    @IsString()
    @MinLength(3)
    title: string

    @IsNumber()
    @IsPositive()
    @IsOptional()
    price?: number

    @IsString()
    @IsOptional()
    description?: string

    @IsString()
    @IsOptional()
    slug?: string

    @IsInt()
    @IsOptional()
    @IsPositive()
    stock?: number

    @IsArray()
    @IsOptional()
    @IsString({ each: true })
    tags?: string[]

    //*verifica que cada item dentro del array cumpla con la validacion IsString
    @IsString({ each: true })
    //*Si es un arreglo
    @IsArray()
    sizes: string[]

    //*IsIn verifica que el valor sea uno de los valores del arreglo
    @IsIn(["men", "women", "kid", "unisex"])
    gender: string
}
