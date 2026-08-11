import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PrismaModule } from '../prisma/prisma.module';
import { CloudinaryService } from '../cloudinary/cloudinary.service';


@Module({
  imports: [
    PassportModule,
    PrismaModule,
  
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const secret = config.get<string>('JWT_SECRET');

  

        return {
          secret: secret || 'fallback_secret',
          signOptions: { expiresIn: '7d' },
        };
      },
    })
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, CloudinaryService],
})
export class AuthModule { }
