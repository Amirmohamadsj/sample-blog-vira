import { ApiProperty, ApiSchema } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNumber, IsOptional, Max, Min } from 'class-validator';

@ApiSchema()
export class PaginationQueryModel {
  @IsNumber({
    allowInfinity: false,
    allowNaN: false,
  })
  @Max(30)
  @Min(1)
  @IsOptional()
  @ApiProperty({
    type: 'number',
  })
  @Transform((ctx) => Number(ctx.value || 10) || 10)
  size!: number;

  @IsNumber({
    allowInfinity: false,
    allowNaN: false,
  })
  @ApiProperty({
    type: 'number',
  })
  @Min(0)
  @IsOptional()
  @Transform((ctx) => Number(ctx.value || 0) || 0)
  offset!: number;

  toTypeORMQuery() {
    return {
      skip: this.offset,
      take: this.size,
    };
  }
}
