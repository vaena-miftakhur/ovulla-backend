import { Module } from '@nestjs/common';
import { PhaseService } from './phase.service.js';
import { PhaseController } from './phase.controller.js';

@Module({
  providers: [PhaseService],
  controllers: [PhaseController]
})
export class PhaseModule {}
