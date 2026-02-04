import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ProjectService {
    constructor(private prisma: PrismaService) { }

    // Donors
    async createDonor(data: Prisma.DonorCreateInput) {
        return this.prisma.donor.create({ data });
    }

    // Projects
    async createProject(data: Prisma.ProjectCreateInput) {
        return this.prisma.project.create({ data });
    }

    async getProjects() {
        return this.prisma.project.findMany({
            include: { donor: true, milestones: true },
        });
    }

    // Milestones
    async createMilestone(data: Prisma.ProjectMilestoneCreateInput) {
        return this.prisma.projectMilestone.create({ data });
    }
}
