import { Table, Column, Model, PrimaryKey, DataType, HasMany, Default } from 'sequelize-typescript';
import Meeting from './Meeting';

@Table({ 
    tableName: 'teams', 
    timestamps: true,
    createdAt: 'created_at', // Map to SQL column
    updatedAt: 'updated_at'  // Map to SQL column
})export default class Team extends Model {
    @PrimaryKey
    @Default(DataType.UUIDV4)
    @Column(DataType.UUID)
    id!: string;

    @Column(DataType.STRING)
    name!: string;

    @HasMany(() => Meeting)
    meetings?: Meeting[];
}