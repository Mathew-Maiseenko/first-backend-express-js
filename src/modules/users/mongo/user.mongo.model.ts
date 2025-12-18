import { model } from 'mongoose'
import userSchema from './user.mongo.schema'

const userModel = model('User', userSchema)

export default userModel
