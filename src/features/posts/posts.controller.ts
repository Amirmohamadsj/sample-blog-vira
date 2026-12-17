import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
} from '@nestjs/swagger';
import { Protected } from 'src/core/decorators/protected.decorator';
import { AuthorizationGuard } from 'src/core/guards/authorization.guard';
import { PaginationQueryModel } from 'src/core/model/pagination-query.model';
import { CreatePostModel } from './model/create-post.model';
import { ListedPostModel } from './model/listed-post.model';
import { PostModel } from './model/post.model';
import { UpdatePostModel } from './model/update-post.model';
import { PostsService } from './posts.service';
import { TokenData } from 'src/core/decorators/token-data.decorator';
import { TokenModel } from 'src/infra/credentials/models/token.model';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  @ApiCreatedResponse({
    type: PostModel,
  })
  @Protected()
  create(
    @Body() createPostDto: CreatePostModel,
    @TokenData() token: TokenModel,
  ) {
    return this.postsService.create(createPostDto.setAuthorId(token.userId));
  }

  @Get()
  @ApiOkResponse({
    type: ListedPostModel,
  })
  @UseGuards(AuthorizationGuard)
  findAll(@Query() query: PaginationQueryModel) {
    return this.postsService.findAll(query);
  }

  @Get(':id')
  @ApiOkResponse({
    type: PostModel,
  })
  findOne(@Param('id') id: string) {
    return this.postsService.findOne(id);
  }

  @Patch(':id')
  @ApiOkResponse({
    type: PostModel,
  })
  update(@Param('id') id: string, @Body() updatePostDto: UpdatePostModel) {
    return this.postsService.update(id, updatePostDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiNoContentResponse()
  async remove(@Param('id') id: string) {
    await this.postsService.remove(id);
  }
}
