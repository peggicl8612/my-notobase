import type { FieldTemplate } from '../../../shared/types/form'
import {
  Edit,
  Money,
  Message,
  Document,
  ArrowDown,
  Select,
  CircleCheck,
  Calendar,
  Clock,
  Upload
} from '@element-plus/icons-vue'

export const useFieldTemplates = () => {
  const templates: FieldTemplate[] = [
    {
      type: 'text',
      label: '文字輸入',
      icon: Edit,
      defaultConfig: {
        placeholder: '請輸入文字'
      }
    },
    {
      type: 'number',
      label: '數字輸入',
      icon: Money,
      defaultConfig: {
        placeholder: '請輸入數字'
      }
    },
    {
      type: 'email',
      label: '電子郵件',
      icon: Message,
      defaultConfig: {
        placeholder: 'example@email.com'
      }
    },
    {
      type: 'textarea',
      label: '多行文字',
      icon: Document,
      defaultConfig: {
        placeholder: '請輸入內容'
      }
    },
    {
      type: 'select',
      label: '下拉選單',
      icon: ArrowDown,
      defaultConfig: {
        options: ['選項1', '選項2']
      }
    },
    {
      type: 'radio',
      label: '單選框',
      icon: CircleCheck,
      defaultConfig: {
        options: ['選項1', '選項2']
      }
    },
    {
      type: 'checkbox',
      label: '複選框',
      icon: Select,
      defaultConfig: {
        options: ['選項1', '選項2']
      }
    },
    {
      type: 'date',
      label: '日期選擇',
      icon: Calendar,
      defaultConfig: {}
    },
    {
      type: 'time',
      label: '時間選擇',
      icon: Clock,
      defaultConfig: {}
    },
    {
      type: 'file',
      label: '檔案上傳',
      icon: Upload,
      defaultConfig: {}
    }
  ]

  const createFieldFromTemplate = (template: FieldTemplate) => {
    return {
      id: `field_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: template.type,
      label: template.label,
      name: `field_${template.type}`,
      required: false,
      ...template.defaultConfig
    }
  }

  return {
    templates,
    createFieldFromTemplate
  }
}