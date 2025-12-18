import { Router } from 'express'
import userController from './user.controller'

const userRouter = Router()

userRouter.get('/', userController.getUsers)
userRouter.get('/:id', userController.getUserById)
userRouter.post('/', userController.addUser)
userRouter.put('/', userController.updateUser)
userRouter.delete('/:id', userController.deleteUserById)

export default userRouter
