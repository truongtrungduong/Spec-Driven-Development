import { Module } from '@nestjs/common';
import { ProjectsModule } from '../projects/projects.module';
import { ReportsController } from './reports.controller';
import { ReportsService } from './reports.service';
import { BudgetService } from './budget.service';
import { JobsService } from './jobs.service';
@Module({ imports: [ProjectsModule], controllers: [ReportsController], providers: [ReportsService, BudgetService, JobsService], exports: [JobsService] })
export class ReportsModule {}
