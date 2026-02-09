import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { doubleCsrf } from 'csrf-csrf';
//import { AuthGuard } from './common/guards/auth.guard';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes( new ValidationPipe());
  //app.useGlobalGuards( new AuthGuard());
  app.setGlobalPrefix('api');
  app.enableCors({
    origin: ['http://localhost:3000', 'http://localhost:4200', 'http://localhost:5174'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    exposedHeaders: ['Content-Range', 'X-Total-Count'],
    maxAge: 600,
    preflightContinue: false,
    optionSuccessStatus: 204,
    creadentials: true,
  });
  const {doubleCsrfProtection} = doubleCsrf({
    cookieOptions: {
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 30, 
    },
    getSecret: () => process.env.CSRF_SECRET as string,
    getSessionIdentifier: (req: any) => req.sessionID as string,
  });
  app.use(doubleCsrfProtection);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
