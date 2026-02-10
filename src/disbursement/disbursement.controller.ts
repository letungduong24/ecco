import { Controller, Get, Post, Body, Patch, Param, UseGuards, Request } from '@nestjs/common';
import { DisbursementService } from './disbursement.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('disbursement')
@UseGuards(AuthGuard('jwt'))
export class DisbursementController {
    constructor(private readonly disbursementService: DisbursementService) { }

    @Post('request')
    createRequest(@Body() data: any, @Request() req: any) {
        return this.disbursementService.createRequest({
            ...data,
            requesterId: req.user.userId,
        });
    }

    @Patch('request/:id/approve')
    approveRequest(@Param('id') id: string, @Request() req: any) {
        return this.disbursementService.approveRequest(id, req.user.userId);
    }

    @Get('requests')
    getRequests() {
        return this.disbursementService.getRequests();
    }
}
