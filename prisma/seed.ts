import { PrismaClient, Role, RequestStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    console.log('Starting seeding...');

    // 1. Clear existing data
    console.log('Cleaning up database...');
    await prisma.requestAttachment.deleteMany();
    await prisma.supportRequest.deleteMany();
    await prisma.projectMilestone.deleteMany();
    await prisma.project.deleteMany();
    await prisma.donorContact.deleteMany();
    await prisma.donor.deleteMany();
    await prisma.householdAttribute.deleteMany();
    await prisma.household.deleteMany();
    await prisma.administrativeUnit.deleteMany();
    await prisma.user.deleteMany();

    // 2. Seed Users
    console.log('Seeding users...');
    const passwordHash = await bcrypt.hash('password123', 10);

    const admin = await prisma.user.create({
        data: {
            username: 'admin',
            passwordHash,
            fullName: 'System Administrator',
            role: Role.ADMIN,
        },
    });

    const manager = await prisma.user.create({
        data: {
            username: 'manager',
            passwordHash,
            fullName: 'Project Manager',
            role: Role.MANAGER,
        },
    });

    const officer = await prisma.user.create({
        data: {
            username: 'officer',
            passwordHash,
            fullName: 'Field Officer',
            role: Role.PROJECT_OFFICER,
        },
    });

    // 3. Seed Administrative Units (Provinces -> Districts -> Communes)
    console.log('Seeding administrative units...');
    const province = await prisma.administrativeUnit.create({
        data: {
            code: 'VN-33',
            name: 'Thừa Thiên Huế',
            level: 1,
        },
    });

    const district = await prisma.administrativeUnit.create({
        data: {
            code: 'VN-33-01',
            name: 'Thành phố Huế',
            level: 2,
            parentCode: province.code,
        },
    });

    const commune = await prisma.administrativeUnit.create({
        data: {
            code: 'VN-33-01-01',
            name: 'Phường Vĩnh Ninh',
            level: 3,
            parentCode: district.code,
        },
    });

    // 4. Seed Donors
    console.log('Seeding donors...');
    const donor = await prisma.donor.create({
        data: {
            name: 'World Health Organization',
            type: 'International NGO',
            website: 'https://www.who.int',
        },
    });

    await prisma.donorContact.create({
        data: {
            donorId: donor.id,
            contactName: 'John Doe',
            email: 'john.doe@who.int',
            phoneNumber: '+1234567890',
            role: 'Program Coordinator',
        },
    });

    // 5. Seed Households
    console.log('Seeding households...');
    const household = await prisma.household.create({
        data: {
            householdCode: 'HH-001',
            headName: 'Nguyễn Văn A',
            locationCode: commune.code,
            povertyStatus: 'Poor',
            membersCount: 4,
        },
    });

    await prisma.householdAttribute.create({
        data: {
            householdId: household.id,
            attributeName: 'Housing Condition',
            attributeValue: 'Temporary housing',
            surveyDate: new Date(),
        },
    });

    // 6. Seed Projects
    console.log('Seeding projects...');
    const project = await prisma.project.create({
        data: {
            donorId: donor.id,
            name: 'Health Support for Poor Households',
            code: 'PROJ-MED-2024',
            budgetTotal: 50000.00,
            startDate: new Date('2024-01-01'),
            endDate: new Date('2024-12-31'),
            status: 'Active',
        },
    });

    const milestone = await prisma.projectMilestone.create({
        data: {
            projectId: project.id,
            name: 'Quarter 1 Distribution',
            deadline: new Date('2024-03-31'),
            isCompleted: true,
            deliverables: 'Medical kits distributed',
        },
    });

    // 7. Seed Support Requests
    console.log('Seeding support requests...');
    const supportRequest = await prisma.supportRequest.create({
        data: {
            projectId: project.id,
            householdId: household.id,
            milestoneId: milestone.id,
            amountRequested: 500.00,
            status: RequestStatus.PENDING,
            requesterId: officer.id,
        },
    });

    await prisma.requestAttachment.create({
        data: {
            requestId: supportRequest.id,
            fileName: 'household_id.pdf',
            fileUrl: 'https://storage.example.com/household_id.pdf',
            fileType: 'application/pdf',
        },
    });

    console.log('Seeding completed successfully.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
