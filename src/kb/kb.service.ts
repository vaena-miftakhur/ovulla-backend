import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateKbDto } from './dto/create-kb.dto.js';
import { Kb } from './entities/kb-entities.js';

@Injectable()
export class KbService {
  constructor(
    @InjectRepository(Kb)
    private readonly kbRepository: Repository<Kb>,
  ) {}

  findAll(): Promise<Kb[]> {
    return this.kbRepository.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number): Promise<Kb> {
    const kb = await this.kbRepository.findOneBy({ id });
    if (!kb) {
      throw new NotFoundException(`KB ${id} tidak ditemukan`);
    }

    return kb;
  }

  create(dto: CreateKbDto): Promise<Kb> {
    const { administrator_id, ...kbData } = dto;
    return this.kbRepository.save(
      this.kbRepository.create({
        ...kbData,
        administrator: { id: administrator_id },
      }),
    );
  }

  async update(id: number, dto: CreateKbDto): Promise<Kb> {
    const kb = await this.findOne(id);
    const { administrator_id, ...kbData } = dto;
    return this.kbRepository.save(
      this.kbRepository.merge(kb, {
        ...kbData,
        administrator: { id: administrator_id },
      }),
    );
  }

  async remove(id: number): Promise<{ message: string; deletedId: number }> {
    await this.findOne(id);
    await this.kbRepository.delete(id);

    return {
      message: `KB ${id} berhasil dihapus`,
      deletedId: id,
    };
  }
}
