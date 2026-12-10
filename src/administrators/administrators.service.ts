import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Administrators } from './entities/administrators-entity.js';
import { CreateAdministratorsDto } from './dto/create-administrators.dto.js';

@Injectable()
export class AdministratorsService {
    constructor(
        @InjectRepository(Administrators)
        private administratorsRepository: Repository<Administrators>,
    ) {}

    // mencari semua data administrator (tanpa password)
    async findAll(): Promise<Administrators[]> {
        return await this.administratorsRepository.find({
            select: { id: true, nama: true, email: true, createdAt: true, updatedAt: true },
            order: { createdAt: 'DESC' },
        });
    }

    // mencari data administrator berdasarkan id
    async findOne(id: string): Promise<Administrators> {
        const administrator = await this.administratorsRepository.findOne({
            where: { id },
            select: { id: true, nama: true, email: true, createdAt: true, updatedAt: true },
        });

        if (!administrator) {
            throw new NotFoundException(`Administrator ${id} tidak ditemukan`);
        }
        return administrator;
    }

    // membuat data administrator baru
    async create(dto: CreateAdministratorsDto): Promise<Administrators> {
        const exist = await this.administratorsRepository.findOneBy({ email: dto.email });
        if (exist) {
            throw new ConflictException('Email sudah terdaftar');
        }

        const hashed = await bcrypt.hash(dto.password, 10);
        const saved = await this.administratorsRepository.save(
            this.administratorsRepository.create({ ...dto, password: hashed }),
        );
        return await this.findOne(saved.id);
    }

    // mengupdate data administrator berdasarkan id
    async update(id: string, dto: CreateAdministratorsDto): Promise<Administrators> {
        const administrator = await this.findOne(id);

        if (dto.email !== administrator.email) {
            const exist = await this.administratorsRepository.findOneBy({ email: dto.email });
            if (exist) {
                throw new ConflictException('Email sudah terdaftar');
            }
        }

        const hashed = await bcrypt.hash(dto.password, 10);
        await this.administratorsRepository.save(
            this.administratorsRepository.merge(administrator, { ...dto, password: hashed }),
        );
        return await this.findOne(id);
    }

    // menghapus data administrator berdasarkan id
    async remove(id: string): Promise<{ message: string; deletedId: string }> {
        await this.findOne(id);
        await this.administratorsRepository.softDelete(id);

        return {
            message: `Administrator ${id} berhasil dihapus`,
            deletedId: id,
        };
    }
}