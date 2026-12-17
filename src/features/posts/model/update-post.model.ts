import { ApiProperty, ApiSchema } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

@ApiSchema()
export class UpdatePostModel {
  @IsString()
  @IsOptional()
  @MaxLength(128)
  @ApiProperty({
    maxLength: 128,
    type: 'string',
    example: 'Fake updated post',
    nullable: true,
    required: false,
  })
  title?: string;

  @IsString()
  @MaxLength(255)
  @IsOptional()
  @ApiProperty({
    maxLength: 255,
    type: 'string',
    example: 'Fake updated post description',
    nullable: true,
    required: false,
  })
  summary?: string;

  toUpdateTypORMPayload() {
    return {
      title: this.title,
      summary: this.summary,
    };
  }
}
