import {
    Body,
    Controller,
    Delete,
    ForbiddenException,
    Get,
    Post as HttpPost,
    Param,
    Patch,
    Req,
    UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { Role } from '../common/enums/role.enum';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PostsService } from './posts.service';

@Controller('posts')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PostsController {
    constructor(private readonly posts: PostsService) {}

    @HttpPost()
    @Roles(Role.Admin, Role.User)
    create(@Body() dto: CreatePostDto, @Req() req: any) {
        // enforce authorId = self unless admin
        if (req.user.role !== Role.Admin && req.user.userId !== dto.authorId) {
            throw new ForbiddenException('Cannot create posts for other users');
        }
        return this.posts.create(dto);
    }

    @Get()
    @Roles(Role.Admin, Role.User)
    findAll() {
        return this.posts.findAll();
    }

    @Get(':id')
    @Roles(Role.Admin, Role.User)
    findOne(@Param('id') id: string) {
        return this.posts.findOne(+id);
    }

    @Patch(':id')
    @Roles(Role.Admin, Role.User)
    update(@Param('id') id: string, @Body() dto: UpdatePostDto, @Req() req: any) {
        // In a real app, check ownership of the post before allowing non-admin updates
        return this.posts.update(+id, dto);
    }

    @Delete(':id')
    @Roles(Role.Admin, Role.User)
    remove(@Param('id') id: string) {
        return this.posts.remove(+id);
    }
}
