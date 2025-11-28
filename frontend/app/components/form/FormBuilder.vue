<!-- 表單建構器 -->
<script setup lang="ts">
import { ref } from "vue";
import { ElMessage } from "element-plus";
import type { FormConfig, FormTemplate } from "../../../../shared/types/form";
import { useFormApi } from "@/composables/useFormApi";
import { useFieldTemplates } from "@/composables/useFieldTemplate";
import FormSidebar from "@/components/form/FormSidebar.vue";
import FormCanvas from "@/components/form/FormCanvas.vue";
import FieldProperties from "@/components/form/FieldProperties.vue";

const { createForm } = useFormApi();
const { templates, createFieldFromTemplate } = useFieldTemplates();

// 表單配置
const formConfig = ref<FormConfig>({
  title: "",
  description: "",
  fields: [],
});

// 當前選中的欄位
const selectedField = ref<FormTemplate | null>(null);

// 從模板建立欄位
const handleAddField = (template: (typeof templates)[0]) => {
  const field = createFieldFromTemplate(template);
  formConfig.value.fields.push(field);
  selectedField.value = field;
  ElMessage.success(`已新增 ${template.label} 欄位`);
};

// 選擇欄位
const handleSelectField = (field: FormTemplate) => {
  selectedField.value = { ...field };
};

// 更新欄位
const handleUpdateField = () => {
  if (!selectedField.value) return;

  const index = formConfig.value.fields.findIndex(
    (f: FormTemplate) => f.id === selectedField.value!.id
  );
  if (index > -1) {
    formConfig.value.fields[index] = { ...selectedField.value };
    ElMessage.success("欄位已更新");
  }
};

// 刪除欄位
const handleDeleteField = (fieldId: string) => {
  const index = formConfig.value.fields.findIndex(
    (f: FormTemplate) => f.id === fieldId
  );
  if (index > -1) {
    formConfig.value.fields.splice(index, 1);
    if (selectedField.value?.id === fieldId) {
      selectedField.value = null;
    }
    ElMessage.success("欄位已刪除");
  }
};

// 提交表單
const handleSubmit = async () => {
  if (!formConfig.value.title) {
    ElMessage.warning("請輸入表單標題");
    return;
  }
  if (formConfig.value.fields.length === 0) {
    ElMessage.warning("請至少新增一個欄位");
    return;
  }

  try {
    const response = await createForm({
      title: formConfig.value.title,
      description: formConfig.value.description,
      fields: formConfig.value.fields,
    });

    if (response.success) {
      ElMessage.success("表單建立成功！");
      // 可以重置表單或導航
      formConfig.value = {
        title: "",
        description: "",
        fields: [],
      };
      selectedField.value = null;
    }
  } catch (error: any) {
    ElMessage.error(error.message || "建立表單失敗");
  }
};
</script>

<template>
  <div class="form-builder">
    <el-container class="builder-container">
      <!-- 左側：欄位模板列表 -->
      <el-aside max-width="250px" class="field-palette">
        <FormSidebar :templates="templates" @add-field="handleAddField" />
      </el-aside>

      <!-- 中間：表單構建區域 -->
      <el-main class="form-canvas">
        <div class="form-header">
          <el-input
            v-model="formConfig.title"
            placeholder="表單標題"
            size="large"
            class="form-title-input"
          />
          <el-input
            v-model="formConfig.description"
            type="textarea"
            :rows="2"
            placeholder="表單描述（選填）"
            class="form-desc-input"
          />
        </div>

        <FormCanvas
          :fields="formConfig.fields"
          :selected-field-id="selectedField?.id"
          @select-field="handleSelectField"
          @delete-field="handleDeleteField"
        />

        <div class="form-actions">
          <el-button
            type="primary"
            class="submit-button"
            size="large"
            @click="handleSubmit"
          >
            儲存表單配置
          </el-button>
        </div>
      </el-main>

      <!-- 右側：欄位屬性編輯器 -->
      <el-aside width="300px" class="field-properties" v-if="selectedField">
        <FieldProperties :field="selectedField" @update="handleUpdateField" />
      </el-aside>
    </el-container>
  </div>
</template>

<style scoped lang="scss">
.form-builder {
  height: 100vh;
  display: flex;
  flex-direction: column;

  .builder-container {
    height: 100%;
  }

  .field-palette {
    background: #f5f7fa;
    border-right: 1px solid #e4e7ed;
    padding: 20px;
    overflow-y: auto;
  }

  .form-canvas {
    padding: 20px;
    overflow-y: auto;
    background: #fafafa;

    .form-header {
      margin-bottom: 30px;

      .form-title-input {
        margin-bottom: 15px;
      }
    }

    .form-actions {
      margin-top: 30px;
      text-align: right;

      .submit-button {
        background-color: rgb(129, 174, 207);
      }
    }
  }

  .field-properties {
    background: #f5f7fa;
    border-left: 1px solid #e4e7ed;
    padding: 20px;
    overflow-y: auto;
  }
}
</style>
