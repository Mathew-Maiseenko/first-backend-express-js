import express, { Application } from 'express'
import fileUpload from 'express-fileupload'
import mongoose from 'mongoose'
import AppConfig from './config/config'
import userRouter from './src/modules/users/users.router'
const app: Application = express()

app.use(express.json())
app.use(fileUpload())
app.use('/api/users', userRouter)

async function main() {
	try {
		await mongoose.connect(AppConfig.MONGO_URL)
		console.log('✅ MongoDB connected successfully')
	} catch (error) {
		console.error('❌ MongoDB connection error:', error)
		process.exit(1)
	}

	app.listen(AppConfig.port, () =>
		console.log('Server is running now!', AppConfig.port)
	)
}

main()
