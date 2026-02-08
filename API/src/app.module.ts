import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { config } from 'dotenv';
import { ChallengesModule } from './challenges/challenges.module';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module';

config();
// console.log(process.env.MONGO_DB_CONNECTION_STRING)

@Module({
  imports: [AuthModule, ChallengesModule, MongooseModule.forRoot(process.env.MONGO_DB_CONNECTION_STRING), UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
