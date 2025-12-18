import { Document } from 'mongoose'

export interface Timestamps {
	createdAt: Date
	updatedAt: Date
}

export interface BaseDocument extends Document, Timestamps {}
