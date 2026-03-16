import { Injectable, NotFoundException } from '@nestjs/common';

import { CreateProductDto } from './dto/create-product.dto';
import { ProductRepository } from './repository/product.repository';
import { MarkRepository } from 'src/mark/repository/marks/mark.repository';

@Injectable()
export class ProductService {

    constructor(
        private readonly productRepository: ProductRepository,
        private readonly markRepository: MarkRepository
    ) {}

    async create(product: CreateProductDto) {

        try {
            const getMarkByid = await this.markRepository.findById(product?.id_mark);
    
            if(!getMarkByid) {
                throw new NotFoundException("Marca não encontrada");
            }
            
            return this.productRepository.create(product);
        } catch (error) {
            console.log('sdasdasd', error)
            throw new Error("aaaa");
        }
    }

    async findAll () {
        return this.productRepository.findAll();
    }

    
}
