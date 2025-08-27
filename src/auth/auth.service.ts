import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Role } from '../common/enums/role.enum';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwt: JwtService
    ) {}

    async register(username: string, password: string, role: Role = Role.User) {
        try {
            console.log('username===:', username, 'password===', password, 'role===', role);
            const existing = await this.usersService.findByUsername(username);
            console.log('existing ==== ', existing);
            if (existing) throw new ConflictException('Username already exists');
            console.log('mijan===', existing);
            const hash = await bcrypt.hash(password, 10);
            const user = await this.usersService.create({
                username,
                password: hash,
                role,
            });

            console.log('user===:', user);

            return this.signUser(user.id, user.username, user.role);
        } catch (error) {
            console.log('error=======', error);
            if (error instanceof ConflictException) {
                throw error;
            }
            throw new Error('Registration failed');
        }
    }

    async login(username: string, password: string) {
        const user = await this.usersService.findByUsername(username);
        if (!user) throw new UnauthorizedException('Invalid credentials');

        const ok = await bcrypt.compare(password, user.password);
        if (!ok) throw new UnauthorizedException('Invalid credentials');

        return this.signUser(user.id, user.username, user.role);
    }

    private signUser(sub: number, username: string, role: Role) {
        const payload = { sub, username, role };
        return {
            access_token: this.jwt.sign(payload),
            user: { id: sub, username, role },
        };
    }
}
