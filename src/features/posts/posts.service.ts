import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PostEntity } from 'src/core/entities';
import { PaginationQueryModel } from 'src/core/model/pagination-query.model';
import { Repository } from 'typeorm';
import { CreatePostModel } from './model/create-post.model';
import { ListedPostModel } from './model/listed-post.model';
import { PostModel } from './model/post.model';
import { UpdatePostModel } from './model/update-post.model';

@Injectable()
export class PostsService {
  @InjectRepository(PostEntity)
  private readonly _postsRepo!: Repository<PostEntity>;

  async create(postData: CreatePostModel): Promise<PostModel> {
    const postEntity = await this._postsRepo.save(postData.toEntityPayload());
    return new PostModel(postEntity);
  }

  async findAll(query: PaginationQueryModel): Promise<ListedPostModel> {
    const [list, total] = await this._postsRepo.findAndCount({
      ...query.toTypeORMQuery(),
    });
    return new ListedPostModel(list).loadFromQuery(query).setTotal(total);
  }

  async findOne(id: string): Promise<PostModel> {
    const postEntity = await this._postsRepo.findOneOrFail({ where: { id } });
    return new PostModel(postEntity);
  }

  async update(id: string, data: UpdatePostModel) {
    const post = await this._postsRepo
      .createQueryBuilder()
      .update()
      .set(data.toUpdateTypORMPayload())
      .where('id = :id', { id })
      .returning('*')
      .execute();
    return new PostModel((post.raw as unknown[])[0] as PostEntity);
  }

  async remove(id: string) {
    const response = await this._postsRepo.delete(id);
    if (!response.affected) throw new NotFoundException('Post not found');
  }
}
