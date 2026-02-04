import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class BeneficiaryService {
    constructor(private prisma: PrismaService) { }

    // Administrative Units
    async createAdminUnit(data: Prisma.AdministrativeUnitCreateInput) {
        return this.prisma.administrativeUnit.create({ data });
    }

    async getAdminUnits() {
        return this.prisma.administrativeUnit.findMany({
            include: { children: true },
        });
    }

    // Households
    async createHousehold(data: Prisma.HouseholdCreateInput) {
        return this.prisma.household.create({ data });
    }

    async getHouseholds(locationCode?: string) {
        return this.prisma.household.findMany({
            where: locationCode ? { locationCode } : {},
            include: { attributes: true, location: true },
        });
    }
}
