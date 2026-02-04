import { Module } from '@nestjs/common';
import { BeneficiaryService } from './beneficiary.service';
import { BeneficiaryController } from './beneficiary.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { EcoSurveyService } from '../eco-survey/eco-survey.service';

@Module({
  imports: [PrismaModule],
  providers: [BeneficiaryService, EcoSurveyService],
  controllers: [BeneficiaryController],
  exports: [BeneficiaryService, EcoSurveyService],
})
export class BeneficiaryModule { }
