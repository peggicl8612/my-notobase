import { Request, Response } from 'express'
import { formService } from '../services/formService.js'
import type {  FormConfig } from '@shared/types/form.js'
import type { ApiResponse, ApiErrorResponse } from '@shared/types/api.js'

export const formController = {
  /**
   * 建立新表單
   * POST /api/forms
   */
  async create(req: Request, res: Response) {
    try {
      const formData = req.body as Omit<FormConfig, 'id' | 'createdAt' | 'updatedAt'>
      const form = await formService.createForm(formData)
      
      const response: ApiResponse<FormConfig> = {
        success: true,
        data: form,
        message: '表單建立成功'
      }
      
      res.status(201).json(response)
    } catch (error: any) {
      const response: ApiErrorResponse = {
          success: false,
          message: '建立表單失敗',
        error: error.message || '建立表單失敗'
      }
      res.status(500).json(response)
    }
  },

  /**
   * 取得所有表單
   * GET /api/forms
   */
  async getAll(req: Request, res: Response) {
    try {
      const forms = await formService.getAllForms()
      
      const response: ApiResponse<FormConfig[]> = {
        success: true,
        data: forms
      }
      
      res.json(response)
    } catch (error: any) {
      const response: ApiErrorResponse = {
          success: false,
          message: '取得表單列表失敗',
        error: error.message || '取得表單列表失敗'
      }
      res.status(500).json(response)
    }
  },

  /**
   * 取得單一表單
   * GET /api/forms/:id
   */
  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params
      const form = await formService.getFormById(id as string)
      
      if (!form) {
        const response: ApiErrorResponse = {
            success: false,
            message: '表單不存在',
          error: '表單不存在'
        }
        return res.status(404).json(response)
      }
      
      const response: ApiResponse<FormConfig> = {
        success: true,
        data: form
      }
      
      res.json(response)
    } catch (error: any) {
      const response: ApiErrorResponse = {
          success: false,
          message: '取得表單失敗',
        error: error.message || '取得表單失敗'
      }
      res.status(500).json(response)
    }
  },

  /**
   * 更新表單
   * PUT /api/forms/:id
   */
  async update(req: Request, res: Response) {
    try {
      const { id } = req.params
      const updates = req.body as Partial<FormConfig>
      
      const form = await formService.updateForm(id as string, updates)
      
      if (!form) {
        const response: ApiErrorResponse = {
            success: false,
            message: '表單不存在',
          error: '表單不存在'
        }
        return res.status(404).json(response)
      }
      
      const response: ApiResponse<FormConfig> = {
        success: true,
        data: form,
        message: '表單更新成功'
      }
      
      res.json(response)
    } catch (error: any) {
      const response: ApiErrorResponse = {
          success: false,
          message: '更新表單失敗',
        error: error.message || '更新表單失敗'
      }
      res.status(500).json(response)
    }
  },

  /**
   * 刪除表單
   * DELETE /api/forms/:id
   */
  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params
      const deleted = await formService.deleteForm(id as string)
      
      if (!deleted) {
        const response: ApiErrorResponse = {
            success: false,
            message: '表單不存在',
          error: '表單不存在'
        }
        return res.status(404).json(response)
      }
      
      const response: ApiResponse<boolean> = {
        success: true,
        message: '表單刪除成功'
      }
      
      res.json(response)
    } catch (error: any) {
      const response: ApiErrorResponse = {
          success: false,
          message: '刪除表單失敗',
        error: error.message || '刪除表單失敗'
      }
      res.status(500).json(response)
    }
  }
}