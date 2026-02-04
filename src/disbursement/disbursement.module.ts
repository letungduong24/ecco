import { Module } from '@nestjs/common';
import { DisbursementService } from './disbursement.service';
import { DisbursementController } from './disbursement.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { AttachmentService } from '../attachment/attachment.service';

@Module({
  imports: [PrismaModule],
  providers: [DisbursementService, AttachmentService],
  controllers: [DisbursementController],
  exports: [DisbursementService, AttachmentService],
})
export class DisbursementModule { }
