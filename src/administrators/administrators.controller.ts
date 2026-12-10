import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Post, Put } from '@nestjs/common';

import { CreateAdministratorsDto } from './dto/create-administrators.dto.js';
import { AdministratorsService } from './administrators.service.js';

@Controller('administrators')
export class AdministratorsController {
    constructor(private readonly administratorsService: AdministratorsService) {}

    // mencari semua data administrator
    @Get()
    findAll() {
        return this.administratorsService.findAll();
    }

    // mencari data administrator berdasarkan id
    @Get(':id')
    findOne(@Param('id', ParseUUIDPipe) id: string) {
        return this.administratorsService.findOne(id);
    }

    // menambahkan data administrator baru
    @Post()
    create(@Body() dto: CreateAdministratorsDto) {
        return this.administratorsService.create(dto);
    }

    // mengubah data administrator berdasarkan id
    @Put(':id')
    update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: CreateAdministratorsDto) {
        return this.administratorsService.update(id, dto);
    }

    // menghapus data administrator berdasarkan id
    @Delete(':id')
    remove(@Param('id', ParseUUIDPipe) id: string) {
        return this.administratorsService.remove(id);
    }
}