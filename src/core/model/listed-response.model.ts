import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { PaginationQueryModel } from './pagination-query.model';

export abstract class ListedResponseModel<T> {
  private _total: number = 0;
  private _size: number = 0;
  private _offset: number = 0;

  @Expose()
  @ApiProperty({
    type: 'number',
  })
  public get total() {
    return this._total;
  }

  @Expose()
  @ApiProperty({
    type: 'number',
  })
  public get size() {
    return this._size;
  }

  @Expose()
  @ApiProperty({
    type: 'number',
  })
  public get offset() {
    return this._offset;
  }

  public abstract get list(): T[];

  setTotal(total: number) {
    this._total = total;
    return this;
  }

  setSize(size: number) {
    this._size = size;
    return this;
  }

  setOffset(offset: number) {
    this._offset = offset;
    return this;
  }

  loadFromQuery(query: PaginationQueryModel) {
    return this.setOffset(query.offset).setSize(query.size);
  }
}
