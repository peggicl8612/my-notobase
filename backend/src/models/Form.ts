import mongoose, { Schema, model, Document } from 'mongoose'
import type { FormField } from '../../../shared/types/form.ts'


// 定義這份 form 在 mongoDB 中的資料結構
export interface IForm extends Document {
    title: string
    description?: string
    fields: FormField[]
    createdAt: Date
    updatedAt: Date
}

const FormFieldSchema = new Schema<FormField>({
    id: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        required: true,
        enum: ['text', 'number', 'email', 'textarea', 'select', 'checkbox', 'radio', 'date', 'time', 'file'],
    },
    label: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    required: {
        type: Boolean,
        default: false,
    },
    placeholder: {
        type:String
    },
    options: {
        type: [String],
    },
    validation: {
        min: { type: Number },
        max: { type: Number },
        pattern: { type: String },
        minLength: { type: Number },
        maxLength: { type: Number },
    },
}, { _id: false })

const FormSchema = new Schema<IForm>({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        trim: true,
    },
    fields: {
        type: [FormFieldSchema],
        required: true,
        default: [],
    }
}, {
    timestamps: true,
    collection: 'forms',
})

export default mongoose.model<IForm>('Form', FormSchema)