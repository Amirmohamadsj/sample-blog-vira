import { ApiProperty, ApiSchema } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';
import { BlockEntity, PostEntity } from 'src/core/entities';
import { UserModel } from 'src/features/auth/model/user.model';

@ApiSchema()
export class PostModel implements PostEntity {
  constructor(initialData?: PostEntity) {
    if (!initialData) return this;
    this.title = initialData.title;
    this.summary = initialData.summary;
    this.authorId = initialData.authorId ?? initialData.author?.id;
    this.blocks = initialData.blocks;
    this.createdAt = initialData.createdAt;
    this.updatedAt = initialData.updatedAt;
    this.deletedAt = initialData.deletedAt;
    this.id = initialData.id;
    this.author = new UserModel(initialData.author);
  }
  @Expose()
  @ApiProperty({ type: 'string' })
  title!: string;

  @Expose()
  @ApiProperty({ type: 'string' })
  summary!: string;

  @Expose()
  @ApiProperty({ type: 'string' })
  authorId!: string;

  @Expose()
  @ApiProperty({ type: UserModel })
  author!: UserModel;

  @Exclude()
  @ApiProperty({ type: 'string' })
  blocks!: BlockEntity[];

  @Expose()
  id!: string;

  @Expose()
  createdAt!: Date;

  @Expose()
  updatedAt!: Date | null;

  @Expose()
  deletedAt!: Date | null;
}
