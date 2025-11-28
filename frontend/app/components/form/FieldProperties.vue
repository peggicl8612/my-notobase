<!-- 欄位屬性編輯器 -->
<script setup lang="ts">
import { ref, watch } from "vue";
import type { FormTemplate } from "../../../../shared/types/form";

const props = defineProps<{
  field: FormTemplate;
}>();

const emit = defineEmits<{
  update: [];
}>();

const localField = ref<FormTemplate>({ ...props.field });

watch(
  () => props.field,
  (newField) => {
    localField.value = { ...newField };
  },
  { deep: true }
);

const handleUpdate = () => {
  Object.assign(props.field, localField.value);
  emit("update");
};

const addOption = () => {
  if (!localField.value.options) {
    localField.value.options = [];
  }
  localField.value.options.push("新選項");
};

const removeOption = (index: number) => {
  if (localField.value.options) {
    localField.value.options.splice(index, 1);
  }
};
</script>

<template>
  <div class="field-properties">
    <div class="properties-header">
      <h3>欄位屬性</h3>
    </div>
    <div class="properties-content">
      <el-form>
        <el-form-item label="欄位標籤">
          <el-input :placeholder="localField.label" @blur="handleUpdate" />
        </el-form-item>
        <el-form-item label="欄位名稱">
          <el-input placeholder="輸入欄位名稱" @blur="handleUpdate" />
        </el-form-item>
        <el-form-item label="佔位符">
          <el-input placeholder="輸入提示文字" @blur="handleUpdate" />
        </el-form-item>
        <el-form-item label="必填">
          <el-switch v-model="localField.required" @change="handleUpdate" />
        </el-form-item>
        <el-form-item
          v-if="['select', 'radio', 'checkbox'].includes(localField.type)"
          label="選項"
        >
          <div
            v-for="(option, idx) in localField.options"
            :key="idx"
            class="option-item"
          >
            <el-input v-model="localField.options![idx]" @blur="handleUpdate" />
            <el-button
              type="danger"
              size="small"
              text
              @click="removeOption(idx)"
            >
              刪除
            </el-button>
          </div>
          <el-button
            type="primary"
            class="add-option-button"
            size="small"
            @click="addOption"
          >
            新增選項
          </el-button>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" class="update-button" @click="handleUpdate"
            >更新欄位</el-button
          >
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<style scoped lang="scss">
.field-properties {
  overflow-x: hidden;
  .properties-header {
    margin-bottom: 20px;

    h3 {
      margin: 0;
      font-size: 16px;
      color: #303133;
    }
  }
  .properties-content {
    width: 100%;
    display: flex;
    padding: 4px 8px;
    text-align: left;
    justify-content: space-between;
    align-items: center;
  }

  .option-item {
    display: flex;
    gap: 8px;
    margin-bottom: 8px;
  }

  .add-option-button {
    background-color: rgb(207, 156, 129);
  }

  .update-button {
    background-color: rgb(129, 174, 207);
  }
}
</style>

<style lang="scss"></style>
