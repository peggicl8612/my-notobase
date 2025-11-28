<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { ElMessage, ElButton, ElEmpty } from "element-plus";
import { Document, Edit, Delete, Notebook } from "@element-plus/icons-vue";
import type { FormConfig } from "../../../shared/types/form";
import { useFormApi } from "@/composables/useFormApi";

const router = useRouter();
const { getAllForms, deleteForm } = useFormApi();

const forms = ref<FormConfig[]>([]);
const loading = ref(false);

// 載入表單列表
const loadForms = async () => {
  loading.value = true;
  try {
    const response = await getAllForms();
    if (response.success && response.data) {
      forms.value = response.data;
    }
  } catch (error: any) {
    ElMessage.error(error.message || "載入表單列表失敗");
  } finally {
    loading.value = false;
  }
};

// 查看/填寫表單
const handleViewForm = (formId: string) => {
  router.push(`/form/${formId}`);
};

// 刪除表單
const handleDeleteForm = async (formId: string, event: Event) => {
  event.stopPropagation();
  try {
    const response = await deleteForm(formId);
    if (response.success) {
      ElMessage.success("表單已刪除");
      loadForms();
    }
  } catch (error: any) {
    ElMessage.error(error.message || "刪除表單失敗");
  }
};

onMounted(() => {
  loadForms();
});
</script>

<template>
  <div class="forms-list-container" v-loading="loading">
    <div class="page-header">
      <h1>我的表單</h1>
      <el-button
        class="create-button"
        @click="router.push('/form/form-builder')"
      >
        <el-icon><Edit /></el-icon>
        建立新表單
      </el-button>
    </div>

    <div v-if="forms.length === 0 && !loading" class="empty-state">
      <el-empty description="還沒有建立任何表單">
        <el-button type="primary" @click="router.push('/form/form-builder')">
          建立第一個表單
        </el-button>
      </el-empty>
    </div>

    <div v-else class="forms-list">
      <div
        v-for="form in forms"
        :key="form.id"
        class="form-list-item"
        @click="handleViewForm(form.id!)"
      >
        <div class="form-item-left">
          <div class="form-icon">
            <el-icon><Document /></el-icon>
          </div>
          <div class="form-info">
            <h3 class="form-title">{{ form.title }}</h3>
            <p v-if="form.description" class="form-description">
              {{ form.description }}
            </p>
            <div class="form-meta">
              <span class="field-count">{{ form.fields.length }} 個欄位</span>
              <span v-if="form.createdAt" class="created-date">
                {{ new Date(form.createdAt).toLocaleDateString() }}
              </span>
            </div>
          </div>
        </div>
        <div class="form-item-right" @click.stop>
          <el-button
            size="small"
            class="fill-button"
            @click="handleViewForm(form.id!)"
          >
            <el-icon><Notebook /></el-icon>
            填寫表單
          </el-button>
          <el-button
            type="danger"
            size="small"
            @click="handleDeleteForm(form.id!, $event)"
          >
            <el-icon><Delete /></el-icon>
            刪除
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.forms-list-container {
  min-height: 100vh;
  background: #f5f7fa;
  padding: 40px 20px;

  .page-header {
    max-width: 1200px;
    margin: 0 auto 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    h1 {
      margin: 0;
      font-size: 32px;
      color: #303133;
    }

    .create-button {
      background-color: rgb(129, 174, 207);
      color: white;

      &:hover {
        background-color: rgb(100, 150, 180);
        box-shadow: 0 4px 10px rgba(129, 174, 207, 0.2);
        transform: scale(1.05);
      }
    }
  }

  .empty-state {
    max-width: 1200px;
    margin: 0 auto;
    padding: 100px 20px;
  }

  .forms-list {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 12px;

    .form-list-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: white;
      border: 1px solid #e4e7ed;
      border-radius: 8px;
      padding: 20px;
      cursor: pointer;
      transition: all 0.3s;

      &:hover {
        border-color: #79a3cc;
        box-shadow: 0 2px 8px rgba(121, 163, 204, 0.2);
        transform: translateX(4px);
      }

      .form-item-left {
        display: flex;
        align-items: center;
        gap: 16px;
        flex: 1;
        min-width: 0;

        .form-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          background: #f0f9ff;
          border-radius: 8px;
          color: #79a3cc;
          font-size: 24px;
          flex-shrink: 0;
        }

        .form-info {
          flex: 1;
          min-width: 0;

          .form-title {
            margin: 0 0 8px 0;
            font-size: 18px;
            font-weight: 600;
            color: #303133;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }

          .form-description {
            margin: 0 0 8px 0;
            color: #606266;
            font-size: 14px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }

          .form-meta {
            display: flex;
            gap: 16px;
            font-size: 12px;
            color: #909399;

            .field-count {
              &::before {
                content: "•";
                margin-right: 8px;
              }
            }
          }
        }
      }

      .form-item-right {
        display: flex;
        align-items: center;
        gap: 12px;
        flex-shrink: 0;
        margin-left: 20px;

        .fill-button {
          background-color: rgb(129, 174, 207);
          display: flex;
          justify-content: space-around;
        }
      }
    }
  }
}
</style>
