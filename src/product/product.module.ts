import { Module } from '@nestjs/common';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { Product } from './models/product.model';
import { SequelizeModule } from '@nestjs/sequelize';
import { ProductRepository } from './repository/product.repository';
import { MarkModule } from 'src/mark/mark.module';

@Module({
    imports: [SequelizeModule.forFeature([Product]), MarkModule],
    controllers: [ProductController],
    providers: [ProductService, ProductRepository],
})

export class ProductModule {}
