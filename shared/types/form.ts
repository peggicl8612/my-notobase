/* Form Schema Types */

export type FieldType =
    | 'text'
    | 'number'
    | 'email'
    | 'textarea'
    | 'select'
    | 'checkbox'
    | 'radio'
    | 'date'
    | 'time'
    | 'file'



// 表單欄位
export interface FormTemplate {
    id: string;
    type: FieldType
    label: string
    name: string
    required: boolean
    placeholder?: string
    options?: string[]
    validation?: FieldValidation
}

// 欄位模板（用於建立欄位）
export interface FieldTemplate {
    type: FieldType
    label: string
    icon: any
    defaultConfig: Partial<Omit<FormTemplate, 'id' | 'type' | 'label'>>
}

// 表單驗證規則
export interface FieldValidation {
    min?: number
    max?: number
    pattern?: string
    minLength?: number
    maxLength?: number
}

// 表單配置
export interface FormConfig {
    id?: string
    title: string
    description?: string
    fields: FormTemplate[]
    createdAt?: string
    updatedAt?: string
}
 

