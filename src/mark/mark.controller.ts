import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';

import { CreateMarkDto } from './dto/create-mark.dto';
import { MarkService } from './marks.service';

@Controller('mark')
export class MarkController {
  constructor(private readonly markService: MarkService) {}

  @Post('create')
  create(@Body() createMarkDto: CreateMarkDto) {
    return this.markService.create(createMarkDto);
  }

  @Get()
  findAll() {
    return this.markService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.markService.findOne(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.markService.remove(+id);
  }
}
