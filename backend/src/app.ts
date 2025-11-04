import express, { json } from 'express'
import config from 'config'
import sequelize from './db/sequelize';
import cors from 'cors'
import notFound from './middlewares/not-found';
import logger from './middlewares/errors/logger';
import responder from './middlewares/errors/responder';
import devRouter from './routers/devRouter'
import meetingsRouter from './routers/meetingsRouter'

const app = express()


const port = config.get<number>('app.port')
const appName = config.get<string>('app.name')

//enable cross site scripting
app.use(cors())

// post decipher middlewares
app.use(json())

// routers
app.use('/groups', devRouter)
app.use('/meetings', meetingsRouter)

//not found
app.use(notFound)
//error middlewares
app.use(logger)
app.use(responder)



sequelize.sync({ force: process.argv[2] === 'sync' })


app.listen(port, () => console.log(`${appName} started on port ${port}`))