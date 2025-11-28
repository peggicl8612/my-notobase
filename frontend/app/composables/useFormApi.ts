import type { FormConfig } from '../../../shared/types/form'
import type { ApiResponse } from '../../../shared/types/api'

export const useFormApi = () => {
    const config = useRuntimeConfig()
    const apiBase = config.public.apiBase || 'http://localhost:3002/api'

    // 建立表單
    const createForm = async (formData: Omit<FormConfig, 'id' | 'createdAt' | 'updatedAt'>) => { 
        try {
            const response = await $fetch<ApiResponse<FormConfig>>(`${apiBase}/forms`, {
                method: 'POST',
                body: formData
            });
            return response;
        } catch (error) {
            console.error('建立表單失敗:', error);
            throw error;
        }
    }

    // 取得所有表單
    const getAllForms = async () => {
        try {
            const response = await $fetch<ApiResponse<FormConfig[]>>(`${apiBase}/forms`, {
                method: 'GET'
            });
            return response;
        } catch (error) {
            console.error('取得表單列表失敗:', error);
            throw error;
        }
    }

    // 取得單一表單
    const getFormById = async (id: string) => {
        try {
            const response = await $fetch<ApiResponse<FormConfig>>(`${apiBase}/forms/${id}`, {
                method: 'GET'
            });
            return response;
        } catch (error) {
            console.error('取得表單失敗:', error);
            throw error;
        }
    }

    // 更新表單
    const updateForm = async (id: string, formData: Partial<FormConfig>) => { 
        try {
            const response = await $fetch<ApiResponse<FormConfig>>(`${apiBase}/forms/${id}`, {
                method: 'PUT',
                body: formData
            });
            return response;
        } catch (error) {
            console.error('更新表單失敗:', error);
            throw error;
        }
    }

    // 刪除表單
    const deleteForm = async (id: string) => {
        try {
            const response = await $fetch<ApiResponse<null>>(`${apiBase}/forms/${id}`, {
                method: 'DELETE'
            });
            return response;
        } catch (error) {
            console.error('刪除表單失敗:', error);
            throw error;
        }
    }

    // 返回定義好的函式給外部使用
    return {
        createForm,
        getAllForms,
        getFormById,
        updateForm,
        deleteForm
    }
}