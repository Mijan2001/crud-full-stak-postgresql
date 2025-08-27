import { Body, Controller, Post } from '@nestjs/common';
import { IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
import { Role } from '../common/enums/role.enum';
import { AuthService } from './auth.service';

export class RegisterDto {
    @IsString() username: string;
    @IsString() @MinLength(6) password: string;
    @IsOptional() @IsEnum(Role) role?: Role;
}

class LoginDto {
    @IsString() username: string;
    @IsString() password: string;
}

@Controller('auth')
export class AuthController {
    constructor(private readonly auth: AuthService) {}

    @Post('register')
    register(@Body() dto: RegisterDto) {
        return this.auth.register(dto.username, dto.password, dto.role ?? Role.User);
    }

    @Post('login')
    login(@Body() dto: LoginDto) {
        return this.auth.login(dto.username, dto.password);
    }
}
