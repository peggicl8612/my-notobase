<!-- 左側欄位模板列表 Sidebar -->
<script setup lang="ts">
import type { FieldTemplate } from "../../../../shared/types/form";

defineProps<{
  templates: FieldTemplate[];
}>();

const emit = defineEmits<{
  addField: [template: FieldTemplate];
}>();
</script>

<template>
  <div class="field-palette">
    <div class="palette-header">
      <h3>選擇欄位</h3>
    </div>
    <div class="field-templates">
      <div
        v-for="template in templates"
        :key="template.type"
        class="field-template-item"
        @click="emit('addField', template)"
      >
        <el-icon><component :is="template.icon" /></el-icon>
        <span>{{ template.label }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.field-palette {
  .palette-header {
    margin: 20px 0;

    h3 {
      margin: 0;
      font-size: 16px;
      color: #303133;
    }
  }

  .field-templates {
    .field-template-item {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px;
      margin-bottom: 8px;
      background: white;
      border: 1px solid #e4e7ed;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.3s;

      &:hover {
        border-color: #abd1af;
        box-shadow: 0 2px 4px rgba(64, 158, 255, 0.2);
      }
    }
  }
}
</style>
