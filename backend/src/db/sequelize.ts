import { Sequelize } from "sequelize-typescript";
import config from 'config'
import DevelopmentGroup from "../models/DevGroup";
import Meeting from "../models/Meeting";




const sequelize = new Sequelize({
    ...config.get('db'),
    dialect: 'mysql',
    models: [Meeting, DevelopmentGroup]

})

export default sequelize