import { InternalServerErrorException, Logger } from '@nestjs/common';
import { ApiProperty, ApiSchema } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmpty, IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { PostEntity } from 'src/core/entities';
import { RequestedUserModel } from 'src/core/model/requested-user.model';
import { DeepPartial } from 'typeorm';

@ApiSchema()
export class CreatePostModel {
  @IsString()
  @IsNotEmpty()
  @MaxLength(128)
  @ApiProperty({
    maxLength: 128,
    type: 'string',
    example: 'Fake post',
  })
  title!: string;

  @IsString()
  @MaxLength(255)
  @IsNotEmpty()
  @ApiProperty({
    maxLength: 255,
    type: 'string',
    example: 'Fake post description',
  })
  summary!: string;

  @IsEmpty()
  @Transform(() => '')
  authorId!: string;

  setAuthorId(user: RequestedUserModel): this;
  setAuthorId(authorId: string): this;
  setAuthorId(data: string | RequestedUserModel) {
    if (typeof data === 'string') this.authorId = data;
    else this.authorId = data.id;
    return this;
  }

  toEntityPayload(): DeepPartial<PostEntity> {
    if (!this.authorId) {
      const ref = Date.now().toString(16);
      Logger.error('Author id is missing to create data', ref);
      Logger.warn("You may forgot to use 'setAuthorId' function !", ref);
      throw new InternalServerErrorException(
        `[ref-${ref}] An internal service caused error, see logs for more info`,
      );
    }
    return {
      title: this.title,
      summary: this.summary,
      authorId: this.authorId,
    };
  }
}
