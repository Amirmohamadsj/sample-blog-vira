import { IsEmail, IsNotEmpty, IsString, IsUUID, validateSync } from 'class-validator';
import type { UserEntity } from 'src/core/entities';

export class TokenModel {
  @IsString()
  @IsNotEmpty()
  @IsUUID('all')
  userId!: string;

  @IsEmail()
  @IsNotEmpty()
  email!: string;

  exp!: number;
  iat!: number;

  toPayload() {
    return {
      userId: this.userId,
      email: this.email,
    };
  }

  static fromUserEntity(user: UserEntity) {
    const model = new TokenModel();
    model.userId = user.id;
    model.email = user.email;
    return model;
  }

  static create(user:unknown):TokenModel{
    let payload = user;

    if(typeof payload ==='string'){
      payload = JSON.parse(payload);
    }

    if(typeof payload !=='object' || payload === null || Array.isArray(payload)){
      throw new Error('Invalid token payload')
    }

    const model = Object.assign(new TokenModel() , payload);

    const errors = validateSync(model);

    if(errors.length > 0 ){
      throw new Error('Invalid token payload');
    }

    return model
    


  }
}
