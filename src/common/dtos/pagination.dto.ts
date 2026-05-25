import { Type } from "class-transformer";
import { IsOptional, IsPositive, Min } from "class-validator";

//TODO: limit es la cantidad de objetos que salen y el offset es desde que objeto inicias

export class PaginationDto {

    @IsOptional()
    @IsPositive()
    //*sirve para que transforme lo que viene en la url como string a numero
    @Type(() => Number)
    limit?: number


    @IsOptional()
    //*no considera al cero como positivo por eso se comento
    //@IsPositive()
    @Min(0)
    //*sirve para que transforme lo que viene en la url como string a numero
    @Type(() => Number)
    offset?: number
}