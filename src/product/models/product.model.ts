import { InferAttributes, InferCreationAttributes } from 'sequelize';
import { Table, Column, Model, DataType, ForeignKey } from 'sequelize-typescript';

import { Mark } from 'src/mark/models/mark.model';

@Table({
    tableName: 'products',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
})

export class Product extends Model<InferAttributes<Product>, InferCreationAttributes<Product>> {
    @Column({
        type: DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    })
    declare id: number;

    @ForeignKey(() => Mark)
    @Column({ type: DataType.INTEGER, allowNull: false })
    id_mark: number;

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    name: string;

    @Column({
        type: DataType.INTEGER,
        allowNull: true,
    })
    stock: number;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    mark: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    description: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        defaultValue: true,
    })
    status: boolean;
}