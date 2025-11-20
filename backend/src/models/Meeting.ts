import { Table, Column, Model, PrimaryKey, DataType, ForeignKey, BelongsTo, Default } from 'sequelize-typescript';
import Team from './Teams';

@Table({ 
    tableName: 'meetings', 
    timestamps: true,
    createdAt: 'created_at', // Map to SQL column
    updatedAt: 'updated_at'  // Map to SQL column
})export default class Meeting extends Model {
    @PrimaryKey
    @Default(DataType.UUIDV4)
    @Column(DataType.UUID)
    id!: string;

    @ForeignKey(() => Team)
    @Column(DataType.UUID)
    team_id!: string;

    @BelongsTo(() => Team)
    team?: Team;

    @Column(DataType.DATE)
    start_datetime!: Date;

    @Column(DataType.DATE)
    end_datetime!: Date;

    @Column(DataType.TEXT)
    description!: string;

    @Column(DataType.STRING)
    room!: string;
}