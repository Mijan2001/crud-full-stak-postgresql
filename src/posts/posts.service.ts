import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { Post } from './post.entity';

@Injectable()
export class PostsService {
    constructor(
        @InjectRepository(Post) private repo: Repository<Post>,
        @InjectRepository(User) private usersRepo: Repository<User>
    ) {}

    async create(dto: CreatePostDto) {
        const author = await this.usersRepo.findOne({ where: { id: dto.authorId } });
        if (!author) throw new NotFoundException('Author not found');
        const post = this.repo.create({ title: dto.title, content: dto.content, author });
        return this.repo.save(post);
    }

    findAll() {
        return this.repo.find();
    }

    async findOne(id: number) {
        const post = await this.repo.findOne({ where: { id } });
        if (!post) throw new NotFoundException('Post not found');
        return post;
    }

    async update(id: number, dto: UpdatePostDto) {
        const post = await this.findOne(id);
        if (dto.authorId) {
            const author = await this.usersRepo.findOne({ where: { id: dto.authorId } });
            if (!author) throw new NotFoundException('Author not found');
            (post as any).author = author;
        }
        Object.assign(post, {
            title: dto.title ?? post.title,
            content: dto.content ?? post.content,
        });
        return this.repo.save(post);
    }

    async remove(id: number) {
        const post = await this.findOne(id);
        await this.repo.remove(post);
        return { deleted: true };
    }
}
