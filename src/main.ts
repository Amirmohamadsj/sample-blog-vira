import { NestFactory, Reflector } from '@nestjs/core';
import { MainModule } from './main.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import {
  ClassSerializerInterceptor,
  ConsoleLogger,
  INestApplication,
  Logger,
  ValidationPipe,
} from '@nestjs/common';
import { DatabaseErrorHandlerInterceptor } from './core/exception-handler/database.interceptor';
import { Request, Response } from 'express';

function configureSwagger(
  app: INestApplication<any>,
  packageName?: string,
  packageVersion?: string,
  packageDescription?: string,
) {
  const config = new DocumentBuilder()
    .setTitle(`${packageName} API`)
    .setDescription(packageDescription ?? '')
    .setVersion(packageVersion ?? '')
    .addServer('http://localhost:3000', 'Local')
    .addServer('https://api.sample-blog.com', 'Production')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documentFactory);

  app.use('/docs/json', (_: Request, res: Response) => {
    res.status(200).json(documentFactory());
  });

  Logger.log(
    '📄 Swagger documentation generated, it is available at /docs & /docs/json',
    SwaggerModule.name,
  );
}

function configureLogger(packageName: string, version: string) {
  const logger = new ConsoleLogger({
    prefix: `${packageName} ${version}`,
  });
  Logger.overrideLogger(logger);
  return logger;
}

async function bootstrap() {
  const PACKAGE_NAME = process.env.npm_package_name || 'nest';
  const PACKAGE_VERSION = process.env.npm_package_version || '0.0.0';
  const PACKAGE_DESCRIPTION = process.env.npm_package_description || '';
  const logger = configureLogger(PACKAGE_NAME, PACKAGE_VERSION);
  const app = await NestFactory.create(MainModule, {
    logger: logger,
  });
  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
    }),
  );

  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));
  app.useGlobalInterceptors(new DatabaseErrorHandlerInterceptor());
  configureSwagger(app, PACKAGE_NAME, PACKAGE_VERSION, PACKAGE_DESCRIPTION);
  await app.listen(process.env.PORT ?? 3000);
}

void bootstrap();
