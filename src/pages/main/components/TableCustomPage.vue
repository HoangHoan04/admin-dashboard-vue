<script setup lang="ts">
import { ref } from "vue";
import TableCustom, { type TableColumn, type RowAction } from "@/components/base/TableCustom.vue";
import ActionLog from "@/components/base/ActionLog.vue";
import { PlusOutlined, HistoryOutlined } from "@ant-design/icons-vue";
import { message } from "ant-design-vue";

interface UserRecord {
  id: number;
  name: string;
  email: string;
  role: string;
  status: boolean;
  department: string;
  salary: number;
  joinedDate: string;
}

const mockData: UserRecord[] = [
  { id: 1, name: "Nguyễn Văn An", email: "an.nguyen@company.com", role: "Quản trị viên", status: true, department: "IT", salary: 25000000, joinedDate: "2023-01-15" },
  { id: 2, name: "Trần Thị Bình", email: "binh.tran@company.com", role: "Trưởng phòng", status: true, department: "Nhân sự", salary: 20000000, joinedDate: "2023-03-20" },
  { id: 3, name: "Lê Hoàng Cường", email: "cuong.le@company.com", role: "Kỹ sư phần mềm", status: true, department: "IT", salary: 18000000, joinedDate: "2023-06-10" },
  { id: 4, name: "Phạm Thị Dung", email: "dung.pham@company.com", role: "Chuyên viên tuyển dụng", status: false, department: "Nhân sự", salary: 12000000, joinedDate: "2023-08-01" },
  { id: 5, name: "Hoàng Minh Đức", email: "duc.hoang@company.com", role: "Kế toán tổng hợp", status: true, department: "Tài chính", salary: 15000000, joinedDate: "2023-09-12" },
];

const data = ref<UserRecord[]>(mockData);
const loading = ref(false);
const showLog = ref(false);

const columns: TableColumn[] = [
  { field: "id", header: "ID", width: 70, sortable: true, align: "center" },
  { field: "name", header: "Họ và tên", sortable: true },
  { field: "email", header: "Email", sortable: true },
  { field: "role", header: "Chức vụ", sortable: true },
  { field: "department", header: "Phòng ban", sortable: true },
  { field: "joinedDate", header: "Ngày vào làm", sortable: true, align: "center" },
];

const rowActions: RowAction[] = [
  {
    key: "edit",
    label: "Sửa",
    severity: "warning",
    onClick: (record) => message.info(`Chỉnh sửa: ${record.name}`),
  },
  {
    key: "delete",
    label: "Xóa",
    severity: "danger",
    onClick: (record) => {
      data.value = data.value.filter((d) => d.id !== record.id);
      message.success(`Đã xóa: ${record.name}`);
    },
  },
];

function handleRefresh() {
  loading.value = true;
  setTimeout(() => {
    data.value = mockData;
    loading.value = false;
    message.success("Đã làm mới dữ liệu!");
  }, 400);
}
</script>

<template>
  <div class="page-container">
    <div class="page-header">
      <h2>Table Custom Component</h2>
      <p class="desc">Bảng dữ liệu doanh nghiệp Ant Design Vue tương thích hoàn toàn giao diện Angular.</p>
    </div>

    <TableCustom
      id="vue-demo-table"
      :data="data"
      :columns="columns"
      :loading="loading"
      :row-actions="rowActions"
      :enable-selection="true"
      :show-index-list="true"
      @refresh="handleRefresh"
    >
      <template #toolbar-left>
        <a-button type="primary" @click="message.info('Mở modal thêm mới')">
          <template #icon><PlusOutlined /></template>
          Thêm mới
        </a-button>
        <a-button @click="showLog = !showLog">
          <template #icon><HistoryOutlined /></template>
          Lịch sử thao tác
        </a-button>
      </template>
    </TableCustom>

    <ActionLog v-if="showLog" entity-name="User" />
  </div>
</template>

<style scoped>
.page-container {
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
