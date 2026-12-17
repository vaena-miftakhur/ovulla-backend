import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Modes } from './entities/modes-entity.js';
import { CreateModesDto } from './dto/create-modes.dto.js';

@Injectable()
export class ModesService {
    constructor(
        @InjectRepository(Modes)
        private modeRepository: Repository<Modes>,
    ) {}

    // mencari semua mode
    async findAll(): Promise<Modes[]> {
        return await this.modeRepository.find({ order: { id: 'ASC' } });
    }

    // mencari mode berdasarkan id
    async findOne(id: number): Promise<Modes> {
        const mode = await this.modeRepository.findOne({ where: { id } });
        if (!mode) {
            throw new NotFoundException(`Mode ${id} tidak ditemukan`);
        }
        return mode;
    }

    // membuat mode baru (jenis tidak boleh ganda -> 409)
    async create(dto: CreateModesDto): Promise<Modes> {
        await this.checkDuplicate(dto.jenis);
        return await this.modeRepository.save(this.modeRepository.create(dto));
    }

    // mengubah mode berdasarkan id
    async update(id: number, dto: CreateModesDto): Promise<Modes> {
        const mode = await this.findOne(id);
        if (dto.jenis !== mode.jenis) {
            await this.checkDuplicate(dto.jenis);
        }
        return await this.modeRepository.save(this.modeRepository.merge(mode, dto));
    }

    // menghapus mode (hapus permanen)
    async remove(id: number): Promise<{ message: string; deletedId: number }> {
        await this.findOne(id);
        await this.modeRepository.delete(id);
        return { message: `Mode ${id} berhasil dihapus`, deletedId: id };
    }

    private async checkDuplicate(jenis: string) {
        const exist = await this.modeRepository.findOneBy({ jenis });
        if (exist) {
            throw new ConflictException(`Mode ${jenis} sudah ada`);
        }
    }
}