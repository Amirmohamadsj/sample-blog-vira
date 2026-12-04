import { ApiSchema, OmitType } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { UserEntity } from 'src/core/entities';
import { AuthModel } from './auth.model';

@ApiSchema()
export class UserModel extends OmitType(AuthModel, ['token']) {
  constructor(user: UserEntity) {
    super(user, '');
  }
}
