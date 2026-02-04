import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, RequestStatus } from '@prisma/client';

@Injectable()
export class DisbursementService {
    constructor(private prisma: PrismaService) { }

    async createRequest(data: {
        projectId: string;
        householdId: string;
        milestoneId?: string;
        amountRequested: number;
        requesterId: string;
    }) {
        // Basic budget check logic could go here
        return this.prisma.supportRequest.create({
            data: {
                projectId: data.projectId,
                householdId: data.householdId,
                milestoneId: data.milestoneId,
                amountRequested: new Prisma.Decimal(data.amountRequested),
                requesterId: data.requesterId,
            },
        });
    }

    async approveRequest(requestId: string, approverId: string) {
        return this.prisma.supportRequest.update({
            where: { id: requestId },
            data: {
                status: RequestStatus.APPROVED,
                approverId,
            },
        });
    }

    async getRequests() {
        return this.prisma.supportRequest.findMany({
            include: {
                project: true,
                household: true,
                requester: true,
                approver: true,
                attachments: true,
            },
        });
    }
}
