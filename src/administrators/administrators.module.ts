import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Administrators } from './entities/administrators-entity.js';
import { AdministratorsService } from './administrators.service.js';
import { AdministratorsController } from './administrators.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([Administrators])],
  providers: [AdministratorsService],
  controllers: [AdministratorsController],
})
export class AdministratorsModule {}