import dotenv from 'dotenv'

dotenv.config()

interface Config {
	port: number
	MONGO_URL: string
}

const config: Config = {
	port: Number(process.env.PORT) || 5000,
	MONGO_URL: process.env.MONGO_URL || '',
}

export default config
