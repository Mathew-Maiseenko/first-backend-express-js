import { Request, Response } from 'express'
import { FileArray } from 'express-fileupload'
import userService from './users.service'

interface FileUploadRequest extends Request {
	files?: FileArray
}

class UserController {
	async getUsers(_: Request, res: Response) {
		const users = await userService.getUsers()
		res.status(200).send(users)
	}

	async getUserById(req: Request<{ id: string }>, res: Response) {
		const userId = req.params.id
		const user = await userService.getUserById(userId)
		res.status(200).send(user)
	}

	async addUser(req: Request, res: Response) {
		if (req.files && !Array.isArray(req.files)) {
			console.log(req.files)
			const user = await userService.addUser(req.body, req.files.photo)

			res.status(200).send(user)
		}
	}

	async updateUser(req: Request, res: Response) {
		const user = await userService.updateUser(req.body)
		res.status(200).send(user)
	}

	async deleteUserById(req: Request<{ id: string }>, res: Response) {
		const userId = req.params.id
		try {
			const user = await userService.deleteUserById(userId)

			console.log(user)

			const response = {
				message: 'User was deleted successfully!',
				data: user,
			}
			res.status(200).send(response)
		} catch (e) {
			res.status(400).send('There is no object, having such id!')
		}
	}
}

export default new UserController()
