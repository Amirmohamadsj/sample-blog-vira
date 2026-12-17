import { DynamicModule } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BlockEntity, PostEntity, UserEntity } from 'src/core/entities';

/**
 * This module is built for registering and managing database
 * @version 0.0.1-beta
 */
export class DatabaseModule {
  /**
   *
   * @description Registers database into a module globally.
   *
   * NOTE: **Don't use this in a featured module**
   *
   * @version 0.0.1-beta
   */
  public static forRoot(schema: string = 'public'): DynamicModule {
    return {
      module: DatabaseModule,
      global: true,
      imports: [
        TypeOrmModule.forRoot({
          type: 'postgres',
          host: 'localhost',
          port: 5432,
          username: 'postgres',
          password: '123456',
          schema,
          database: 'sample_blog_db',
          autoLoadEntities: true,
          synchronize: true,
          entities: [UserEntity, PostEntity, BlockEntity],
        }),
      ],
    };
  }
}
