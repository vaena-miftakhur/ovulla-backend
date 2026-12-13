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
import { CreateTransactionsDetailDto } from './dto/create-transactions-detail.dto.js';
import { TransactionsDetailService } from './transactions-detail.service.js';

@Controller('transactions-detail')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class TransactionsDetailController {
  constructor(private readonly transactionsDetailService: TransactionsDetailService) {}

  @Get()
  findAll() {
    return this.transactionsDetailService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.transactionsDetailService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateTransactionsDetailDto) {
    return this.transactionsDetailService.create(dto);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateTransactionsDetailDto) {
    return this.transactionsDetailService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.transactionsDetailService.remove(id);
  }
}
