import { Injectable } from '@nestjs/common';
import { CreateMarkDto } from './dto/create-mark.dto';
import { MarkRepository } from './repository/marks/mark.repository';

@Injectable()
export class MarkService {

  constructor(private readonly markRepository: MarkRepository) {}
  
  create(createMarkDto: CreateMarkDto) {
    return this.markRepository.create(createMarkDto);
  }

  findAll() {
    return `This action returns all mark`;
  }

  findOne(id: number) {
    return `This action returns a #${id} mark`;
  }

  remove(id: number) {
    return `This action removes a #${id} mark`;
  }
}
