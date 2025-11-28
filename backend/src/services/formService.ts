import Form, { IForm } from '../models/Form.js'
import type { FormField, FormConfig } from '@shared/types/form.js'

export const formService = {
    // 建立表單
    async createForm(formData: Omit<FormConfig, 'id' | 'createdAt' | 'updatedAt'>): Promise<FormConfig> {
        const form = new Form({
            title: formData.title,
            description: formData.description,
            fields: formData.fields
        })

        const savedForm = await form.save()

        return {
            id: savedForm._id.toString(),
            title: savedForm.title,
            description: savedForm.description,
            fields: savedForm.fields,
            createdAt: savedForm.createdAt.toISOString(),
            updatedAt: savedForm.updatedAt.toISOString(),
        } as FormConfig
    },

    // 取得所有表單
    async getAllForms(): Promise<FormConfig[]> {
        const forms = await Form.find().sort({ createdAt: -1 })

        return forms.map(form => ({
            id: form._id.toString(),
            title: form.title,
            description: form.description,
            fields: form.fields,
            createdAt: form.createdAt.toISOString(),
            updatedAt: form.updatedAt.toISOString(),
        })) as FormConfig[]
    },

    // 根據 id 取得表單
    async getFormById(id: string): Promise<FormConfig | null> {
        const form = await Form.findById(id)

        if (!form) {
            return null
        }

        return {
            id: form._id.toString(),
            title: form.title,
            description: form.description,
            fields: form.fields,
            createdAt: form.createdAt.toISOString(),
            updatedAt: form.updatedAt.toISOString(),
        } as FormConfig
    },

    // 更新表單
    async updateForm(id: string, updates: Partial<Omit<FormConfig, 'id' | 'createdAt'>>): Promise<FormConfig | null> {
        const form = await Form.findByIdAndUpdate(
            id,
            {
                ...updates,
                updatedAt: new Date()
            },
            {new: true, runValidators: true}
        )

        if (!form) {
            return null
        }

        return {
            id: form._id.toString(),
            title: form.title,
            description: form.description,
            fields: form.fields,
            createdAt: form.createdAt.toISOString(),
            updatedAt: form.updatedAt.toISOString(),
        } as FormConfig
    },
    // 刪除表單
    async deleteForm(id: string): Promise<boolean> {
        const result = await Form.findByIdAndDelete(id)
        return !!result
    }
}
