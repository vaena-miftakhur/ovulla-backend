import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Phase } from './entities/phase-entity.js';
import { PhaseController } from './phase.controller.js';
import { PhaseService } from './phase.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Phase])],
  controllers: [PhaseController],
  providers: [PhaseService],
})
export class PhaseModule {}
