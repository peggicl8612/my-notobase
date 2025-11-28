<script setup lang="ts">
import { useRouter } from "vue-router";
import { ArrowLeft } from "@element-plus/icons-vue";

definePageMeta({
  title: "表單構建器",
});

const router = useRouter();

const handleBack = () => {
  router.push("/");
};
</script>

<template>
  <div class="form-builder-page">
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
    <FormBuilder />
  </div>
</template>

<style scoped lang="scss">
.form-builder-page {
  .page-header {
    position: fixed;
    top: 20px;
    left: 20px;
    z-index: 1000;

    .back-button {
      font-size: 16px;
      color: #303133;

      &:hover {
        color: #79a3cc;
      }
    }
  }
}
</style>
