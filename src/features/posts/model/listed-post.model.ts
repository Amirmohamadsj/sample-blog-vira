import { ListedResponseModel } from 'src/core/model/listed-response.model';
import { PostModel } from './post.model';
import { PostEntity } from 'src/core/entities';
import { Expose } from 'class-transformer';
import { ApiProperty, ApiSchema } from '@nestjs/swagger';

@ApiSchema()
export class ListedPostModel extends ListedResponseModel<PostModel> {
  constructor(private readonly _posts: PostEntity[]) {
    super();
  }

  @Expose()
  @ApiProperty({
    type: PostModel,
    isArray: true,
  })
  public get list(): PostModel[] {
    return this._posts.map((item) => new PostModel(item));
  }
}
