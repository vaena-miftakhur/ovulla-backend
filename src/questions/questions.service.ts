import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateQuestionsDto } from './dto/create-questions.dto.js';
import { Questions } from './entities/questions-entity.js';

@Injectable()
export class QuestionsService {
  constructor(
    @InjectRepository(Questions)
    private readonly questionsRepository: Repository<Questions>,
  ) {}

  findAll(): Promise<Questions[]> {
    return this.questionsRepository.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number): Promise<Questions> {
    const question = await this.questionsRepository.findOneBy({ id });
    if (!question) {
      throw new NotFoundException(`Pertanyaan ${id} tidak ditemukan`);
    }

    return question;
  }

  create(dto: CreateQuestionsDto): Promise<Questions> {
    return this.questionsRepository.save(this.questionsRepository.create(dto));
  }

  async update(id: number, dto: CreateQuestionsDto): Promise<Questions> {
    const question = await this.findOne(id);
    return this.questionsRepository.save(this.questionsRepository.merge(question, dto));
  }

  async remove(id: number): Promise<{ message: string; deletedId: number }> {
    await this.findOne(id);
    await this.questionsRepository.delete(id);

    return {
      message: `Pertanyaan ${id} berhasil dihapus`,
      deletedId: id,
    };
  }
}
