import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";

import { Mark } from "src/mark/models/mark.model";

@Injectable()
export class MarkRepository {

    constructor(@InjectModel(Mark) private readonly model: typeof Mark) {}

    create(data: Partial<Mark>) {
        return this.model.create(data as any);
    }

    findAll() {
        return this.model.findAll();
    }

    findById(id: number) {
        return this.model.findByPk(id);
    }
}