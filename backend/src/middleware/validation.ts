import { Request, Response, NextFunction } from 'express'
// 在 ts 中使用 zod 定義 Schema，可自動推斷此 Schema 對應 ts 介面(interface)或型別(type)
import { z } from 'zod'
import type { ApiErrorResponse } from '@shared/types/api.js'

// 表單欄位驗證 Schema
const FormFieldSchema = z.object({
    id: z.string(),
    type: z.enum(['text', 'number', 'email', 'textarea', 'select', 'checkbox', 'radio', 'date', 'time', 'file']),
    label: z.string().min(1),
    name: z.string().min(1),
    required: z.boolean(),
    placeholder: z.string().optional(),
    options: z.array(z.string()).optional(),
    validation: z.object({
        min: z.number().optional(),
        max: z.number().optional(),
        pattern: z.string().optional(),
        minLength: z.number().optional(),
        maxLength: z.number().optional(),
    }).optional() // 將 validation 設為可選
})

// 建立表單驗證 Schema
const CreateFormSchema = z.object({
    title: z.string().min(1, '表單標題為必填'),
    description: z.string().optional(),
    fields: z.array(FormFieldSchema).min(1, '至少需要一個欄位')
})

// 更新表單驗證 Schema
const UpdateFormSchema = z.object({
    title: z.string().min(1).optional(),
    description: z.string().optional(),
    fields: z.array(FormFieldSchema).min(1).optional(),
})

export const validateForm = (req: Request, res: Response, next: NextFunction) => {
    try {
        CreateFormSchema.parse(req.body)
        next()
    } catch (error: any) {
        const response: ApiErrorResponse = {
            success: false,
            message: error.errors?.[0]?.message || '資料驗證失敗',
            // 加入詳細錯誤資訊（開發環境）
            ...(process.env.NODE_ENV === 'development' && {
                error: error.errors
            })
        }
        res.status(400).json(response)
    }
}

export const validateUpdateForm = (req: Request, res: Response, next: NextFunction) => {
    try {
        UpdateFormSchema.parse(req.body)
        next()
    } catch (error: any) {
        const response: ApiErrorResponse = {
            success: false,
            message: error.errors?.[0]?.message || '資料驗證失敗'
        }
        res.status(400).json(response)
    }
}