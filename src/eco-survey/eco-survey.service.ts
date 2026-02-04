import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class EcoSurveyService {
    constructor(private prisma: PrismaService) { }

    async addAttribute(householdId: string, name: string, value: string, surveyDate: Date) {
        return this.prisma.householdAttribute.create({
            data: {
                householdId,
                attributeName: name,
                attributeValue: value,
                surveyDate,
            },
        });
    }

    async getAttributes(householdId: string) {
        return this.prisma.householdAttribute.findMany({
            where: { householdId },
            orderBy: { surveyDate: 'desc' },
        });
    }
}
