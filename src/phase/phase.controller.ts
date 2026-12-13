import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { CreatePhaseDto } from './dto/create-phase.dto.js';
import { PhaseService } from './phase.service.js';

@Controller('phase')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class PhaseController {
  constructor(private readonly phaseService: PhaseService) {}

  @Get()
  findAll() {
    return this.phaseService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.phaseService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreatePhaseDto) {
    return this.phaseService.create(dto);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreatePhaseDto) {
    return this.phaseService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.phaseService.remove(id);
  }
}
