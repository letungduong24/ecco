import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { BeneficiaryModule } from './beneficiary/beneficiary.module';
import { EcoSurveyService } from './eco-survey/eco-survey.service';
import { EcoSurveyController } from './eco-survey/eco-survey.controller';
import { ProjectModule } from './project/project.module';
import { DisbursementModule } from './disbursement/disbursement.module';
import { AttachmentService } from './attachment/attachment.service';

@Module({
  imports: [PrismaModule, AuthModule, UsersModule, BeneficiaryModule, ProjectModule, DisbursementModule],
  controllers: [AppController, EcoSurveyController],
  providers: [AppService, EcoSurveyService, AttachmentService],
})
export class AppModule { }
