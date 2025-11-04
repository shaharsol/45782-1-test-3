import { AllowNull, BelongsTo, Column, DataType, Default, ForeignKey, Model, PrimaryKey, Table } from "sequelize-typescript";
import Team from "./Team";

@Table({
    underscored: true
})
export default class Meeting extends Model {

    @PrimaryKey
    @Default(DataType.INTEGER)
    @Column(DataType.INTEGER)
    id: number

    @ForeignKey(() => Team)
    @AllowNull(false)
    @Column(DataType.INTEGER)
    teamId: number

    @AllowNull(false)
    @Column(DataType.DATE)
    startDatetime: Date

    @AllowNull(false)
    @Column(DataType.DATE)
    endDatetime: Date

    @AllowNull(false)
    @Column(DataType.TEXT)
    description: string

    @BelongsTo(() => Team)
    team: Team

}
