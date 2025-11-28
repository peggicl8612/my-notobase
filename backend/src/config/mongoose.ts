import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/nocobase'

// 連接到 MongoDB
export const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log('MongoDB 連線成功')
   } catch (error) {
    console.error('MongoDB 連線失敗:', error)
    process.exit(1)
  }
}

// 監聽連線事件
mongoose.connection.on('connected', () => {
  console.log('MongoDB 已連接')
})

mongoose.connection.on('error', (err) => {
  console.error('MongoDB 連線錯誤:', err)
})

mongoose.connection.on('disconnected', () => {
  console.log('MongoDB 已斷線')
})

// 關閉連線
process.on('SIGINT', async () => {
  await mongoose.connection.close()
  console.log('MongoDB 連線已關閉')
  process.exit(0)
})

export default mongoose

