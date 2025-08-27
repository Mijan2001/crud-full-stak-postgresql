import {
    Body,
    Controller,
    Delete,
    ForbiddenException,
    Get,
    Param,
    Patch,
    Post,
    Req,
    UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { Role } from '../common/enums/role.enum';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersService } from './users.service';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
    constructor(private readonly users: UsersService) {}

    // Admin can create users
    @Post()
    @Roles(Role.Admin)
    create(@Body() dto: CreateUserDto) {
        return this.users.create(dto);
    }

    // Admin-only list
    @Get()
    @Roles(Role.Admin)
    findAll() {
        return this.users.findAll();
    }

    // Admin or owner can get
    @Get(':id')
    @Roles(Role.Admin, Role.User)
    async findOne(@Param('id') id: string, @Req() req: any) {
        const uid = +id;
        const isOwner = req.user?.userId === uid;
        if (!isOwner && req.user?.role !== Role.Admin) throw new ForbiddenException();
        const user = await this.users.findOne(uid);
        if (user) delete (user as any).password;
        return user;
    }

    // Admin or owner can update
    @Patch(':id')
    @Roles(Role.Admin, Role.User)
    async update(@Param('id') id: string, @Body() dto: UpdateUserDto, @Req() req: any) {
        const uid = +id;
        const isOwner = req.user?.userId === uid;
        if (!isOwner && req.user?.role !== Role.Admin) throw new ForbiddenException();
        return this.users.update(uid, dto);
    }

    // Admin-only delete
    @Delete(':id')
    @Roles(Role.Admin)
    remove(@Param('id') id: string) {
        return this.users.remove(+id);
    }
}
