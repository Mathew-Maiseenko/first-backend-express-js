import { BaseDocument } from '../../../types/base.mongo.interface'

export interface User extends BaseDocument {
	name: string
	surname: string
	photo?: string
}
