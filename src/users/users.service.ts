import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './user.entity';

@Injectable()
export class UsersService {
    constructor(@InjectRepository(User) private repo: Repository<User>) {}

    async create(dto: CreateUserDto | Partial<User>) {
        const user = this.repo.create(dto);
        return this.repo.save(user);
    }

    findAll() {
        return this.repo.find({ select: ['id', 'username', 'role'] });
    }

    findOne(id: number) {
        return this.repo.findOne({ where: { id } });
    }

    findByUsername(username: string) {
        console.log('userService===', username);
        return this.repo.findOne({ where: { username } });
    }

    async update(id: number, dto: UpdateUserDto) {
        const user = await this.findOne(id);
        if (!user) throw new NotFoundException('User not found');
        Object.assign(user, dto);
        return this.repo.save(user);
    }

    async remove(id: number) {
        const user = await this.findOne(id);
        if (!user) throw new NotFoundException('User not found');
        await this.repo.remove(user);
        return { deleted: true };
    }
}
