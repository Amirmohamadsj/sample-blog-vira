import {
  Injectable,
  Inject,
  UnauthorizedException,
  ConflictException
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from 'src/core/entities';
import type { Repository } from 'typeorm';
import type { SignInModel } from './model/sign-in.model';
import type { SignUpModel } from './model/sign-up.model';
import { PasswordService } from 'src/infra/credentials/password.service';

@Injectable()
export class AuthService {
  @InjectRepository(UserEntity)
  private readonly userRepo!: Repository<UserEntity>;

  @Inject(PasswordService)
  private readonly passwordService!: PasswordService;

  /**
   *
   * @description Creates a user
   */
  public async signUp(data: SignUpModel) {
    const existingUser = await this.userRepo.findOne({
      where : {email : data.email}
    });

    if(existingUser){
        throw new ConflictException('Email already exists');
    }
    const passwordHash = await this.passwordService.hash(data.password)
    // Logger.debug(data, AuthService.name);
    // Logger.debug(`Password hash: ${passwordHash}`, AuthService.name);
    const user = await this.userRepo.save({
      age: data.age,
      name: data.name,
      email: data.email,
      password: passwordHash,
    });
    return user;
  }

  /**
   *
   * @description Finds and validates a user by its own email and password
   */
  public async signIn(data: SignInModel) {
    const user = await this.userRepo.findOne({
      where: {
        email: data.email,
      },
    });
    if (!user) throw new UnauthorizedException('Invalid email or password');

    const isPasswordValid = await this.passwordService.verify(
      user.password,
      data.password
    )
    if (!isPasswordValid)
      throw new UnauthorizedException('Invalid email or password');
    return user;
  }
}
