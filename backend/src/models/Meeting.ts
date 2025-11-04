import { AllowNull, BelongsTo, Column, DataType, Default, ForeignKey, HasMany, Model, PrimaryKey, Table } from "sequelize-typescript";
const { DataTypes } = require('sequelize');
import DevTeam from "./DevTeam";

@Table({
    underscored: true,
    timestamps: false
})
export default class Meeting extends Model {

    @PrimaryKey
    @Default(DataType.UUIDV4)
    @Column(DataType.UUID)
    id: string

    @ForeignKey(() => DevTeam)
    @AllowNull(false)
    @Column(DataType.UUID)
    devTeamId: string // -> devTeam.id


    @AllowNull(false)
    @Column(DataType.STRING)
    description: string

    @AllowNull(false)
    @Column(DataType.STRING)
    room: string

    @AllowNull(false)
    @Default(DataTypes.NOW)
    @Column(DataType.DATE)
    startedAt: Date

    @AllowNull(false)
    @Default(DataTypes.NOW)
    @Column(DataType.DATE)
    endedAt: Date

    @BelongsTo(() => DevTeam)
    devTeam: DevTeam

}