import type { UploadedFile } from 'express-fileupload'
import path from 'path'
import { v4 } from 'uuid'

class FilesService {
	async saveFile(picture: UploadedFile) {
		const fileName = v4() + '.jpg'
		const filePath = path.resolve('static')
		picture.mv(filePath + '/' + fileName)
		return fileName
	}
}

export default new FilesService()
