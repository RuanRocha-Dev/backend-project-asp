import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { MarkRepository } from './repository/marks/mark.repository';
import { MarkService } from './marks.service';
import { MarkController } from './mark.controller';
import { Mark } from './models/mark.model';

@Module({
  imports: [SequelizeModule.forFeature([Mark])],
  controllers: [MarkController],
  providers: [MarkService, MarkRepository],
  exports: [MarkRepository]
})
export class MarkModule {}
