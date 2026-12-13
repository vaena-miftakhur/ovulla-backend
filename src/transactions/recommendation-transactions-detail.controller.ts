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
import { CreateRecommendationTransactionsDetailDto } from './dto/create-recommendation-transactions-detail.dto.js';
import { RecommendationTransactionsDetailService } from './recommendation-transactions-detail.service.js';

@Controller('recommendation-transactions-detail')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class RecommendationTransactionsDetailController {
  constructor(
    private readonly recommendationService: RecommendationTransactionsDetailService,
  ) {}

  @Get()
  findAll() {
    return this.recommendationService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.recommendationService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateRecommendationTransactionsDetailDto) {
    return this.recommendationService.create(dto);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateRecommendationTransactionsDetailDto,
  ) {
    return this.recommendationService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.recommendationService.remove(id);
  }
}
