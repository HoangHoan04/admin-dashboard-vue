<script setup lang="ts">
import { reactive } from "vue";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons-vue";
import { message } from "ant-design-vue";

const filters = reactive({
  keyword: "",
  department: undefined,
  status: undefined,
  dateRange: [],
});

function handleReset() {
  filters.keyword = "";
  filters.department = undefined;
  filters.status = undefined;
  filters.dateRange = [];
  message.info("Đã đặt lại bộ lọc");
}

function handleSearch() {
  message.success("Đang áp dụng bộ lọc...");
}
</script>

<template>
  <div class="filter-page">
    <div class="page-header">
      <h2>Filter Custom Component</h2>
      <p class="desc">Bộ lọc dữ liệu nâng cao với giao diện linh hoạt.</p>
    </div>

    <a-card title="Tiêu chí tìm kiếm" style="border-radius: 12px">
      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :xs="24" :sm="12" :md="6">
            <a-form-item label="Từ khóa">
              <a-input v-model:value="filters.keyword" placeholder="Tìm theo tên, email..." allow-clear />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="12" :md="6">
            <a-form-item label="Phòng ban">
              <a-select v-model:value="filters.department" placeholder="Chọn phòng ban" allow-clear>
                <a-select-option value="IT">Công nghệ thông tin</a-select-option>
                <a-select-option value="HR">Nhân sự</a-select-option>
                <a-select-option value="Finance">Tài chính</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="12" :md="6">
            <a-form-item label="Trạng thái">
              <a-select v-model:value="filters.status" placeholder="Tất cả trạng thái" allow-clear>
                <a-select-option value="active">Đang hoạt động</a-select-option>
                <a-select-option value="inactive">Tạm ngưng</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :xs="24" :sm="12" :md="6">
            <a-form-item label="Khoảng thời gian">
              <a-range-picker v-model:value="filters.dateRange" style="width: 100%" />
            </a-form-item>
          </a-col>
        </a-row>

        <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 8px">
          <a-button @click="handleReset">
            <template #icon><ReloadOutlined /></template>
            Đặt lại
          </a-button>
          <a-button type="primary" @click="handleSearch">
            <template #icon><SearchOutlined /></template>
            Tìm kiếm
          </a-button>
        </div>
      </a-form>
    </a-card>
  </div>
</template>

<style scoped>
.filter-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.page-header h2 {
  font-size: 20px;
  font-weight: 700;
  color: var(--foreground);
}

.desc {
  color: var(--muted-foreground);
  font-size: 13px;
  margin-top: 4px;
}
</style>
