import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // VAPT Compliance: Security Headers
  app.use(helmet());
  
  // Parse HttpOnly cookies for JWT authentication
  app.use(cookieParser());
  
  // VAPT Compliance: Strict CORS whitelist
  app.enableCors({
    origin: process.env.CORS_WHITELIST ? process.env.CORS_WHITELIST.split(',') : ['http://localhost:3000'],
    credentials: true, // Required for HttpOnly cookies
  });

  // VAPT Compliance: Input Validation Pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      disableErrorMessages: process.env.NODE_ENV === 'production', // Prevent information leakage
    }),
  );

  // Note: CSRF protection and Rate Limiting will be handled via Guards/Interceptors within the AppModule
  
  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();
