import { AllowNull, Column, DataType, Default, HasMany, Model, PrimaryKey, Table } from "sequelize-typescript";
import Meeting from "./Meeting";

@Table({
    underscored: true
})
export default class Team extends Model {

    @PrimaryKey
    @Default(DataType.INTEGER)
    @Column(DataType.INTEGER)
    id: number

    @AllowNull(false)
    @Column(DataType.STRING)
    name: string

    @HasMany(() => Meeting)
    meetings: Meeting[]

}
