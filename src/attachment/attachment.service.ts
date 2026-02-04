import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AttachmentService {
    constructor(private prisma: PrismaService) { }

    async addAttachment(requestId: string, fileName: string, fileUrl: string, fileType: string) {
        return this.prisma.requestAttachment.create({
            data: {
                requestId,
                fileName,
                fileUrl,
                fileType,
            },
        });
    }

    async getAttachments(requestId: string) {
        return this.prisma.requestAttachment.findMany({
            where: { requestId },
        });
    }
}
