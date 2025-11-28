<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { ElMessage } from "element-plus";
import type { FormConfig } from "../../../../shared/types/form";
import { useFormApi } from "@/composables/useFormApi";
import { ArrowLeft } from "@element-plus/icons-vue";

const route = useRoute();
const router = useRouter();
const { getFormById } = useFormApi();

// 表單配置
const formConfig = ref<FormConfig | null>(null);
const formData = ref<Record<string, any>>({});
const loading = ref(false);

// 返回
const handleBack = () => {
  router.push("/");
};
// 載入表單
onMounted(async () => {
  const formId = route.params.id as string;
  if (formId) {
    loading.value = true;
    try {
      const response = await getFormById(formId);
      if (response.success && response.data) {
        formConfig.value = response.data;
        // 初始化表單數據
        formConfig.value.fields.forEach((field) => {
          if (field.type === "checkbox") {
            formData.value[field.name] = [];
          } else {
            formData.value[field.name] = "";
          }
        });
      }
    } catch (error: any) {
      ElMessage.error(error.message || "載入表單失敗");
    } finally {
      loading.value = false;
    }
  }
});

// 提交表單
const handleSubmit = async () => {
  if (!formConfig.value) return;

  // 驗證必填欄位
  for (const field of formConfig.value.fields) {
    if (field.required) {
      const value = formData.value[field.name];
      if (
        !value ||
        (Array.isArray(value) && value.length === 0) ||
        (typeof value === "string" && value.trim() === "")
      ) {
        ElMessage.warning(`請填寫 ${field.label}`);
        return;
      }
    }
  }

  // 這裡可以發送到後端保存表單填寫結果
  console.log("表單數據:", formData.value);
  ElMessage.success("表單提交成功！");
};
</script>

<template>
  <div class="form-view-container" v-loading="loading">
    <div class="page-header">
      <el-button
        type="text"
        :icon="ArrowLeft"
        @click="handleBack"
        class="back-button"
      >
        返回
      </el-button>
    </div>
    <div v-if="formConfig" class="form-view">
      <!-- 表單標題和描述 -->
      <div class="form-header">
        <h1 class="form-title">{{ formConfig.title }}</h1>
        <p v-if="formConfig.description" class="form-description">
          {{ formConfig.description }}
        </p>
      </div>

      <!-- 表單欄位 -->
      <el-form :model="formData" label-width="120px" class="form-content">
        <el-form-item
          v-for="field in formConfig.fields"
          :key="field.id"
          :label="field.label"
          :required="field.required"
        >
          <!-- 文字輸入 -->
          <el-input
            v-if="field.type === 'text' || field.type === 'email'"
            v-model="formData[field.name]"
            :placeholder="field.placeholder"
            :type="field.type === 'email' ? 'email' : 'text'"
          />

          <!-- 數字輸入 -->
          <el-input-number
            v-else-if="field.type === 'number'"
            v-model="formData[field.name]"
            :placeholder="field.placeholder"
            style="width: 100%"
          />

          <!-- 多行文字 -->
          <el-input
            v-else-if="field.type === 'textarea'"
            v-model="formData[field.name]"
            type="textarea"
            :rows="4"
            :placeholder="field.placeholder"
          />

          <!-- 下拉選單 -->
          <el-select
            v-else-if="field.type === 'select'"
            v-model="formData[field.name]"
            placeholder="請選擇"
            style="width: 100%"
          >
            <el-option
              v-for="(option, idx) in field.options"
              :key="idx"
              :label="option"
              :value="option"
            />
          </el-select>

          <!-- 單選框 -->
          <el-radio-group
            v-else-if="field.type === 'radio'"
            v-model="formData[field.name]"
          >
            <el-radio
              v-for="(option, idx) in field.options"
              :key="idx"
              :label="option"
            >
              {{ option }}
            </el-radio>
          </el-radio-group>

          <!-- 複選框 -->
          <el-checkbox-group
            v-else-if="field.type === 'checkbox'"
            v-model="formData[field.name]"
          >
            <el-checkbox
              v-for="(option, idx) in field.options"
              :key="idx"
              :label="option"
            >
              {{ option }}
            </el-checkbox>
          </el-checkbox-group>

          <!-- 日期選擇 -->
          <el-date-picker
            v-else-if="field.type === 'date'"
            v-model="formData[field.name]"
            type="date"
            placeholder="選擇日期"
            style="width: 100%"
          />

          <!-- 時間選擇 -->
          <el-time-picker
            v-else-if="field.type === 'time'"
            v-model="formData[field.name]"
            placeholder="選擇時間"
            style="width: 100%"
          />

          <!-- 檔案上傳 -->
          <el-upload
            v-else-if="field.type === 'file'"
            v-model:file-list="formData[field.name]"
            :auto-upload="false"
            :limit="1"
          >
            <el-button type="primary">選擇檔案</el-button>
          </el-upload>
        </el-form-item>
      </el-form>

      <!-- 提交按鈕 -->
      <div class="form-actions">
        <el-button type="primary" size="large" @click="handleSubmit">
          提交表單
        </el-button>
      </div>
    </div>

    <div v-else-if="!loading" class="empty-state">
      <p>表單不存在或載入失敗</p>
    </div>
  </div>
</template>

<style scoped lang="scss">
.form-view-container {
  min-height: 100vh;
  background: #f5f7fa;
  padding: 40px 20px;

  .page-header {
    position: fixed;
    top: 20px;
    left: 20px;

    .back-button {
      font-size: 16px;
      color: #303133;

      &:hover {
        color: #79a3cc;
      }
    }
  }

  .form-view {
    max-width: 800px;
    margin: 20px 0 auto;
    background: white;
    border-radius: 8px;
    padding: 40px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);

    .form-header {
      margin-bottom: 40px;
      text-align: center;
      border-bottom: 2px solid #e4e7ed;
      padding-bottom: 20px;

      .form-title {
        margin: 0 0 10px 0;
        font-size: 28px;
        color: #303133;
      }

      .form-description {
        margin: 0;
        color: #606266;
        font-size: 14px;
      }
    }

    .form-content {
      margin-bottom: 30px;
    }

    .form-actions {
      text-align: center;
      margin-top: 30px;
      padding-top: 30px;
      border-top: 1px solid #e4e7ed;
    }
  }

  .empty-state {
    text-align: center;
    padding: 60px 20px;
    color: #909399;
  }
}
</style>
