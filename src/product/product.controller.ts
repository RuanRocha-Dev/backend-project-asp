import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductService } from './product.service';

@Controller('product')
export class ProductController {

    // Esse é o melhor jeito de se injetar uma service na controller, o mais recomendado
    constructor(private readonly productService: ProductService) {}

    @Post('/create')
    create(@Body() product: CreateProductDto) {
        return this.productService.create(product);
    }

    @Get('/:id')
    getById(@Param('id') id: string) {
        return 
    }
}
