import { Module } from '@nestjs/common';
import { DatabaseModule } from './infra/database/database.module';
import { FeaturesModule } from './features/features.module';
import { CredentialsModule } from './infra/credentials/credentials.module';
import { ConfigModule } from '@nestjs/config';


@Module({
  imports: [
    DatabaseModule.forRoot(),
    ConfigModule.forRoot({isGlobal: true}),
    CredentialsModule.forRootAsync(),
    FeaturesModule,
  ],
  controllers: [],
  providers: [],
})
export class MainModule {}
