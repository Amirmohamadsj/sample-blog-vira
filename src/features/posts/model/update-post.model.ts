import { ApiSchema } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

@ApiSchema()
export class UpdatePostModel {
  @IsString()
  @IsOptional()
  @MaxLength(128)
  title?: string;

  @IsString()
  @MaxLength(255)
  @IsOptional()
  summary?: string;

  toUpdateTypORMPayload() {
    return {
      title: this.title,
      summary: this.summary,
    };
  }
}
