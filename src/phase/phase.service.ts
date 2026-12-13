import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePhaseDto } from './dto/create-phase.dto.js';
import { Phase } from './entities/phase-entity.js';

@Injectable()
export class PhaseService {
  constructor(
    @InjectRepository(Phase)
    private readonly phaseRepository: Repository<Phase>,
  ) {}

  findAll(): Promise<Phase[]> {
    return this.phaseRepository.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number): Promise<Phase> {
    const phase = await this.phaseRepository.findOneBy({ id });
    if (!phase) {
      throw new NotFoundException(`Fase ${id} tidak ditemukan`);
    }

    return phase;
  }

  create(dto: CreatePhaseDto): Promise<Phase> {
    return this.phaseRepository.save(this.phaseRepository.create(dto));
  }

  async update(id: number, dto: CreatePhaseDto): Promise<Phase> {
    const phase = await this.findOne(id);
    return this.phaseRepository.save(this.phaseRepository.merge(phase, dto));
  }

  async remove(id: number): Promise<{ message: string; deletedId: number }> {
    await this.findOne(id);
    await this.phaseRepository.delete(id);

    return {
      message: `Fase ${id} berhasil dihapus`,
      deletedId: id,
    };
  }
}
