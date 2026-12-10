import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Modes } from './entities/modes-entity.js';
import { ModesService } from './modes.service.js';
import { ModesController } from './modes.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([Modes])],
  providers: [ModesService],
  controllers: [ModesController],
})
export class ModesModule {}