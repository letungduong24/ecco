import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { ProjectService } from './project.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('project')
@UseGuards(AuthGuard('jwt'))
export class ProjectController {
    constructor(private readonly projectService: ProjectService) { }

    @Post('donor')
    createDonor(@Body() data: any) {
        return this.projectService.createDonor(data);
    }

    @Post('project')
    createProject(@Body() data: any) {
        return this.projectService.createProject(data);
    }

    @Get('projects')
    getProjects() {
        return this.projectService.getProjects();
    }

    @Post('milestone')
    createMilestone(@Body() data: any) {
        return this.projectService.createMilestone(data);
    }
}
