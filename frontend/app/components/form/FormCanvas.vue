<!-- 表單主要建構區 -->
<script setup lang="ts">
import { computed } from "vue";
import draggable from "vuedraggable";
import type { FormTemplate } from "../../../../shared/types/form";
import { Rank, Delete } from "@element-plus/icons-vue";

const props = defineProps<{
  fields: FormTemplate[];
  selectedFieldId?: string | null;
}>();

const emit = defineEmits<{
  selectField: [field: FormTemplate];
  deleteField: [fieldId: string];
}>();

const fieldsModel = computed({
  get: () => props.fields,
  set: (value: FormTemplate[]) => {
    // vuedraggable 會自動更新順序
  },
});
</script>

<template>
  <div class="form-canvas-container">
    <div class="canvas-header">
      <h3>表單欄位</h3>
    </div>

    <div v-if="fields.length === 0" class="empty-state">
      <p>從左側點選欄位開始建立表單</p>
    </div>

    <draggable
      v-model="fieldsModel"
      item-key="id"
      class="form-fields-list"
      handle=".drag-handle"
    >
      <template #item="{ element: field }">
        <div
          class="form-field-item"
          :class="{ active: selectedFieldId === field.id }"
          @click="emit('selectField', field)"
        >
          <div class="field-header">
            <el-icon class="drag-handle"><Rank /></el-icon>
            <span class="field-label">{{ field.label }}</span>
            <el-button
              type="danger"
              size="small"
              text
              @click.stop="emit('deleteField', field.id)"
            >
              <el-icon><Delete /></el-icon>
            </el-button>
          </div>
          <div class="field-preview">
            <!-- 根據欄位類型顯示預覽 -->
            <el-input
              v-if="field.type === 'text' || field.type === 'email'"
              :placeholder="field.placeholder"
              :disabled="true"
            />
            <el-input-number
              v-else-if="field.type === 'number'"
              :disabled="true"
            />
            <el-input
              v-else-if="field.type === 'textarea'"
              type="textarea"
              :placeholder="field.placeholder"
              :disabled="true"
            />
            <el-select
              v-else-if="field.type === 'select'"
              :disabled="true"
              placeholder="請選擇"
            >
              <el-option
                v-for="(option, idx) in field.options"
                :key="idx"
                :label="option"
                :value="option"
              />
            </el-select>
            <el-radio-group v-else-if="field.type === 'radio'" :disabled="true">
              <el-radio
                v-for="(option, idx) in field.options"
                :key="idx"
                :label="option"
              />
            </el-radio-group>
            <el-checkbox-group
              v-else-if="field.type === 'checkbox'"
              :disabled="true"
            >
              <el-checkbox
                v-for="(option, idx) in field.options"
                :key="idx"
                :label="option"
              />
            </el-checkbox-group>
            <el-date-picker
              v-else-if="field.type === 'date'"
              type="date"
              :disabled="true"
              placeholder="選擇日期"
            />
            <el-time-picker
              v-else-if="field.type === 'time'"
              :disabled="true"
              placeholder="選擇時間"
            />
            <el-upload
              v-else-if="field.type === 'file'"
              :disabled="true"
              :auto-upload="false"
            >
              <el-button :disabled="true">選擇檔案</el-button>
            </el-upload>
          </div>
        </div>
      </template>
    </draggable>
  </div>
</template>

<style scoped lang="scss">
.form-canvas-container {
  min-height: 400px;
  padding: 20px;
  background: #fafafa;
  border: 2px dashed #dcdfe6;
  border-radius: 4px;

  .canvas-header {
    margin-bottom: 20px;

    h3 {
      margin: 0;
      font-size: 16px;
      color: #303133;
    }
  }

  .empty-state {
    text-align: center;
    padding: 60px 20px;
    color: #909399;
  }

  .form-fields-list {
    .form-field-item {
      background: white;
      border: 2px solid #e4e7ed;
      border-radius: 4px;
      padding: 15px;
      margin-bottom: 15px;
      cursor: pointer;
      transition: all 0.3s;

      &.active {
        border-color: #abd1af;
        box-shadow: 0 2px 8px rgba(64, 158, 255, 0.3);
      }

      .field-header {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 10px;

        .drag-handle {
          cursor: move;
          color: #909399;
        }

        .field-label {
          flex: 1;
          font-weight: 500;
        }
      }

      .field-preview {
        pointer-events: none;
      }
    }
  }
}
</style>
