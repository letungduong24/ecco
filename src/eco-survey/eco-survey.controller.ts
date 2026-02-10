import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { EcoSurveyService } from './eco-survey.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('eco-survey')
@UseGuards(AuthGuard('jwt'))
export class EcoSurveyController {
    constructor(private readonly ecoSurveyService: EcoSurveyService) { }

    @Post('attribute')
    addAttribute(@Body() data: { householdId: string; name: string; value: string; surveyDate: string }) {
        return this.ecoSurveyService.addAttribute(
            data.householdId,
            data.name,
            data.value,
            new Date(data.surveyDate),
        );
    }

    @Get('household/:id/attributes')
    getAttributes(@Param('id') id: string) {
        return this.ecoSurveyService.getAttributes(id);
    }
}
