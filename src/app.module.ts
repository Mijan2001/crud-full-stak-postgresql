import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { Post } from './posts/post.entity';
import { PostsModule } from './posts/posts.module';
import { User } from './users/user.entity';
import { UsersModule } from './users/users.module';

@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        TypeOrmModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (config: ConfigService) => ({
                type: config.get<'postgres'>('DB_TYPE', 'postgres'),
                host: config.get<string>('DB_HOST'),
                port: parseInt(config.get('DB_PORT', '5432')),
                username: config.get<string>('DB_USER'),
                password: config.get<string>('DB_PASS'),
                database: config.get<string>('DB_NAME'),
                entities: [User, Post],
                synchronize: config.get<string>('TYPEORM_SYNC', 'false') === 'true',
                // ssl: { rejectUnauthorized: false }, // enable if needed in prod
            }),
        }),
        UsersModule,
        AuthModule,
        PostsModule,
    ],
})
export class AppModule {}
