import { Module } from '@nestjs/common';
import { ChallengesController } from './challenges.controller';
import { ChallengesService } from './challenges.service';
import { MongooseModule } from '@nestjs/mongoose';
import { ChallengeSchema, SolutionSchema } from './schemas/challenge.schema';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [MongooseModule.forFeature([{name: 'Challenge', schema: ChallengeSchema},
   {name: 'Solution', schema: SolutionSchema}]), UsersModule],
  controllers: [ChallengesController],
  providers: [ChallengesService]
})
export class ChallengesModule {}
