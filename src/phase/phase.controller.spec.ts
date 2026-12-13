import { Test, TestingModule } from '@nestjs/testing';
import { PhaseController } from './phase.controller.js';
import { PhaseService } from './phase.service.js';

describe('PhaseController', () => {
  let controller: PhaseController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PhaseController],
      providers: [{ provide: PhaseService, useValue: {} }],
    }).compile();

    controller = module.get<PhaseController>(PhaseController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
