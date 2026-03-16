import { InferAttributes, InferCreationAttributes } from 'sequelize';
import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { Product } from 'src/product/models/product.model';

@Table({
    tableName: 'marks',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
})

export class Mark extends Model<InferAttributes<Mark>, InferCreationAttributes<Mark>> {
    @Column({
        type: DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    })
    declare id: number;

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    name: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    url_logo: string;

    @HasMany(() => Product)
    products: Product[];
}