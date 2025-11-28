import { Router } from 'express'
import { formController } from '../controllers/formController.js'
import { validateForm, validateUpdateForm } from '../middleware/validation.js'

const router = Router()

// 建立表單
router.post('/', validateForm, formController.create)
// 取得所有表單
router.get('/', formController.getAll)
// 取得單一表單
router.get('/:id', formController.getById)
// 更新表單
router.put('/:id', validateUpdateForm, formController.update)
// 刪除表單
router.delete('/:id', formController.delete)

export default router