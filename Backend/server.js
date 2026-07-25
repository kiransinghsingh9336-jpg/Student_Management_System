import express from  'express'
import cors from 'cors'
import dotenv from  'dotenv'
import connectdb from './config/db.js'
import router from './routes/StudentRoutes.js'
dotenv.config()

const app =express()
app.use(express.json())
app.use(cors())

connectdb()
app.use('/api/student', router)

    
app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
