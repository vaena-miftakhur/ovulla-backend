import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Kb } from './entities/kb-entities.js';
import { KbController } from './kb.controller.js';
import { KbService } from './kb.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Kb])],
  controllers: [KbController],
  providers: [KbService],
})
export class KbModule {}
