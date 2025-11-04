import { AllowNull, BelongsTo, Column, DataType, Default, ForeignKey, HasMany, Model, PrimaryKey, Table } from "sequelize-typescript";
import DevelopmentGroup from "./DevGroup";

@Table({
    underscored: true
})
export default class Meeting extends Model {

    @PrimaryKey
    @Default(DataType.UUIDV4)
    @Column(DataType.UUID)
    id: string

    @AllowNull(false)
    @Column(DataType.STRING)
    name: string

    @ForeignKey(() => DevelopmentGroup)
    @AllowNull(false)
    @Column(DataType.UUID)
    devGroupId: string

    @AllowNull(false)
    @Column(DataType.DATE)
    startDate: Date

    @AllowNull(false)
    @Column(DataType.DATE)
    endDate: Date

    @AllowNull(false)
    @Column(DataType.STRING(256))
    description: string

    @AllowNull(false)
    @Column(DataType.STRING)
    room: string

    @BelongsTo(() => DevelopmentGroup)
    devGroups: DevelopmentGroup

}