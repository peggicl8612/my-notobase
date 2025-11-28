import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { connectDB } from './src/config/mongoose.js'
import formRoutes from './src/routes/form.js'
import { errorHandler, notFoundHandler } from './src/middleware/errorHandler.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// 連接資料庫
connectDB()

// 基本路由
app.get('/', (req, res) => {
  res.json({
    message: 'Backend API is running!',
    status: 'ok',
  })
})

app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
  })
})

// API 路由
app.use('/api/forms', formRoutes)

// 錯誤處理ㄧ
app.use(errorHandler)
app.use(notFoundHandler)

// 啟動伺服器
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

export default app

