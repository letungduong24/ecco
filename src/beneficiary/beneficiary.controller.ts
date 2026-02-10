import { Controller, Get, Post, Body, Query, UseGuards } from '@nestjs/common';
import { BeneficiaryService } from './beneficiary.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('beneficiary')
@UseGuards(AuthGuard('jwt'))
export class BeneficiaryController {
    constructor(private readonly beneficiaryService: BeneficiaryService) { }

    @Post('admin-unit')
    createAdminUnit(@Body() data: any) {
        return this.beneficiaryService.createAdminUnit(data);
    }

    @Get('admin-units')
    getAdminUnits() {
        return this.beneficiaryService.getAdminUnits();
    }

    @Post('household')
    createHousehold(@Body() data: any) {
        return this.beneficiaryService.createHousehold(data);
    }

    @Get('households')
    getHouseholds(@Query('locationCode') locationCode: string) {
        return this.beneficiaryService.getHouseholds(locationCode);
    }
}
