import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { ModesService } from './modes.service.js';
import { CreateModesDto } from './dto/create-modes.dto.js';

@Controller('modes')
export class ModesController {
    constructor(private readonly modesService: ModesService) {}

    @Get()
    findAll() {
        return this.modesService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.modesService.findOne(id);
    }

    @Post()
    create(@Body() dto: CreateModesDto) {
        return this.modesService.create(dto);
    }

    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateModesDto) {
        return this.modesService.update(id, dto);
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.modesService.remove(id);
    }
}