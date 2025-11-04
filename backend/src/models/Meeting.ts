import { AllowNull, BelongsTo, Column, DataType, Default, ForeignKey, Model, PrimaryKey, Table } from "sequelize-typescript";
import Team from "./Team";


@Table({
    underscored: true
})
export default class Meeting extends Model {
    @PrimaryKey
    @Default(DataType.UUIDV4)
    @Column(DataType.UUID)
    id: string

    @ForeignKey(() => Team)
    @AllowNull(false)
    @Column(DataType.UUID)
    teamId: string

    @AllowNull(false)
    @Column(DataType.DATE)
    dateOfStart: Date

    @AllowNull(false)
    @Column(DataType.DATE)
    dateOfEnd: Date

    @AllowNull(false)
    @Column(DataType.STRING)
    description: string

    @AllowNull(false)
    @Column(DataType.STRING)
    meetingRoom: string

    @BelongsTo(() => Team, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    team: Team
}
