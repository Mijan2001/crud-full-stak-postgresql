import { Type } from 'class-transformer';
import { IsInt, IsString, MinLength } from 'class-validator';

export class CreatePostDto {
    @IsString()
    @MinLength(3)
    title: string;

    @IsString()
    @MinLength(1)
    content: string;

    @IsInt()
    @Type(() => Number)
    authorId: number;
}
