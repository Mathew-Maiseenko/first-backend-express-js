import { UploadedFile } from 'express-fileupload'
import filesService from '../files/files.service'
import userModel from './mongo/user.mongo.model'
import { User } from './types/user.interface'

class UserMongoService {
	async getUsers() {
		const users = await userModel.find({})
		return users
	}

	async getUserById(id: string) {
		const user = await userModel.findById(id)
		return user
	}

	async deleteUserById(id: string) {
		const user = await userModel.findByIdAndDelete(id)

		return user
	}

	async updateUser(newUserData: User) {
		try {
			if (!newUserData._id) {
				throw Error('There is no id in new user data!')
			}

			const user = await userModel.findByIdAndUpdate(
				newUserData._id,
				newUserData,
				{ new: true }
			)
			return user
		} catch (e) {
			console.error(e)
		}
	}

	async addUser(newUserData: User, picture?: UploadedFile | UploadedFile[]) {
		console.log('Service')
		try {
			let filePath: string | null = null
			if (picture && !Array.isArray(picture)) {
				filePath = (await filesService.saveFile(picture)) || null
			}
			const user = await userModel.create(newUserData)
			console.log(user)
			const response = {
				file: filePath,
				data: user,
			}
			return response
		} catch (e) {
			console.error(e)
		}
	}
}

export default new UserMongoService()
