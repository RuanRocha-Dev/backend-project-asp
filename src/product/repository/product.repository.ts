import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";

import { Product } from "../models/product.model";

@Injectable()
export class ProductRepository {
    constructor(@InjectModel(Product) private readonly model: typeof Product) {}

    create(data: Partial<Product>) {
        return this.model.create(data as any);
    }

    findAll() {
        return this.model.findAll();
    }

    findById(id: number) {
        return this.model.findByPk(id);
    }
}