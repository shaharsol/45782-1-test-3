import { Sequelize } from "sequelize-typescript";
import config from 'config'
import DevTeam from "../models/DevTeam";
import Meeting from "../models/Meeting";


const sequelize = new Sequelize({
    ...config.get('db'),
    dialect: 'mysql',
    models: [DevTeam, Meeting],
    logging: console.log
})

export default sequelize