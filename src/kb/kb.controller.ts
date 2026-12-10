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
import { CreateKbDto } from './dto/create-kb.dto.js';
import { KbService } from './kb.service.js';

@Controller('kb')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class KbController {
  constructor(private readonly kbService: KbService) {}

  @Get()
  findAll() {
    return this.kbService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.kbService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateKbDto) {
    return this.kbService.create(dto);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateKbDto) {
    return this.kbService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.kbService.remove(id);
  }
}
