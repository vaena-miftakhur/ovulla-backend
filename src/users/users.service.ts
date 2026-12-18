import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Users } from './entities/users-entity.js';
import { CreateUsersDto } from './dto/create-users.dto.js';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(Users)
        private userRepository: Repository<Users>,
    ) {}

    // mencari semua data user (tanpa password)
    async findAll(): Promise<Users[]> {
        return await this.userRepository.find({
            select: {
                id: true,
                nama: true,
                email: true,
                tanggal_haid_terakhir: true,
                phase: { id: true, nama_fase: true, keterangan: true },
                createdAt: true,
                updatedAt: true,
            },
            relations: { phase: true },
            order: { createdAt: 'DESC' },
        });
    }

    // mencari data user berdasarkan id
    async findOne(id: string): Promise<Users> {
        const user = await this.userRepository.findOne({
            where: { id },
            select: {
                id: true,
                nama: true,
                email: true,
                tanggal_haid_terakhir: true,
                phase: { id: true, nama_fase: true, keterangan: true },
                createdAt: true,
                updatedAt: true,
            },
            relations: { phase: true },
        });

        if (!user) {
            throw new NotFoundException(`User ${id} tidak ditemukan`);
        }
        return user;
    }

    async findById(id: string): Promise<Users> {
        const user = await this.userRepository.findOne({
            where: { id },
            select: { id: true, nama: true, email: true, isActive: true },
        });

        if (!user) {
            throw new NotFoundException(`User ${id} tidak ditemukan`);
        }
        return user;
    }

    async findByEmail(email: string): Promise<Users | null> {
        return this.userRepository.findOne({
            where: { email: email.trim().toLowerCase() },
            select: { id: true, nama: true, email: true, isActive: true },
        });
    }

    async findByEmailWithPassword(email: string): Promise<Users | null> {
        return this.userRepository.findOne({
            where: { email: email.trim().toLowerCase() },
            select: {
                id: true,
                nama: true,
                email: true,
                password: true,
                isActive: true,
            },
        });
    }

    async findByGoogleSub(googleSub: string): Promise<Users | null> {
        return this.userRepository.findOne({
            where: { googleSub },
            select: { id: true, nama: true, email: true, isActive: true },
        });
    }

    async updatePassword(id: string, password: string): Promise<void> {
        const user = await this.userRepository.findOneBy({ id });
        if (!user) {
            throw new NotFoundException(`User ${id} tidak ditemukan`);
        }

        user.password = await bcrypt.hash(password, 10);
        await this.userRepository.save(user);
    }

    // membuat data user baru
    async create(dto: CreateUsersDto): Promise<Users> {
        const email = dto.email.trim().toLowerCase();
        const exist = await this.userRepository.findOneBy({ email });
        if (exist) {
            throw new ConflictException('Email sudah terdaftar');
        }

        const hashed = await bcrypt.hash(dto.password, 10);
        const saved = await this.userRepository.save(
            this.userRepository.create({ ...dto, email, password: hashed }),
        );
        return await this.findOne(saved.id);
    }

    async createGoogleUser(
        nama: string,
        email: string,
        googleSub: string,
    ): Promise<Users> {
        const normalizedEmail = email.trim().toLowerCase();
        const [existingEmail, existingGoogleSub] = await Promise.all([
            this.userRepository.findOneBy({ email: normalizedEmail }),
            this.userRepository.findOneBy({ googleSub }),
        ]);
        if (existingEmail || existingGoogleSub) {
            throw new ConflictException('Email sudah terdaftar');
        }

        const saved = await this.userRepository.save(
            this.userRepository.create({
                nama,
                email: normalizedEmail,
                password: null,
                googleSub,
            }),
        );
        return this.findById(saved.id);
    }

    async linkGoogleAccount(id: string, googleSub: string): Promise<void> {
        const user = await this.userRepository.findOneBy({ id });
        if (!user) {
            throw new NotFoundException(`User ${id} tidak ditemukan`);
        }

        const linkedUser = await this.userRepository.findOneBy({ googleSub });
        if (linkedUser && linkedUser.id !== id) {
            throw new ConflictException('Akun Google sudah terhubung ke user lain');
        }

        user.googleSub = googleSub;
        await this.userRepository.save(user);
    }

    // mengupdate data user berdasarkan id
    async update(id: string, dto: CreateUsersDto): Promise<Users> {
        const user = await this.findOne(id);

        const email = dto.email.trim().toLowerCase();
        if (email !== user.email) {
            const exist = await this.userRepository.findOneBy({ email });
            if (exist) {
                throw new ConflictException('Email sudah terdaftar');
            }
        }

        const hashed = await bcrypt.hash(dto.password, 10);
        await this.userRepository.save(
            this.userRepository.merge(user, {
                ...dto,
                email,
                password: hashed,
            }),
        );
        return await this.findOne(id);
    }

    // menghapus data user berdasarkan id
    async remove(id: string): Promise<{ message: string; deletedId: string }> {
        await this.findOne(id);
        await this.userRepository.softDelete(id);

        return {
            message: `User ${id} berhasil dihapus`,
            deletedId: id,
        };
    }
}