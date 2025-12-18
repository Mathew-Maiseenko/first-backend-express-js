import { Schema } from 'mongoose'
import { User } from '../types/user.interface'

const userSchema = new Schema<User>({
	name: {
		type: String,
		required: true,
	},
	surname: {
		type: String,
		required: true,
	},
	photo: {
		type: String,
		required: false,
		default: null,
	},
})

export default userSchema
