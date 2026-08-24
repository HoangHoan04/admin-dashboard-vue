<script setup lang="ts">
import { ref } from "vue";
import { HistoryOutlined, EyeOutlined } from "@ant-design/icons-vue";

const props = defineProps<{
  entityName?: string;
  entityId?: string;
}>();

interface LogItem {
  id: string;
  action: string;
  userName: string;
  createdDate: string;
  oldValue?: string;
  newValue?: string;
  ipAddress?: string;
}

const mockLogs: LogItem[] = [
  {
    id: "1",
    action: "UPDATE",
    userName: "admin",
    createdDate: "2026-08-24 09:30:15",
    oldValue: JSON.stringify({ role: "Staff", status: "Active" }, null, 2),
    newValue: JSON.stringify({ role: "Manager", status: "Active" }, null, 2),
    ipAddress: "192.168.1.100",
  },
  {
    id: "2",
    action: "CREATE",
    userName: "system",
    createdDate: "2026-08-20 14:12:00",
    oldValue: "",
    newValue: JSON.stringify({ username: "john_doe", role: "Staff" }, null, 2),
    ipAddress: "127.0.0.1",
  },
];

const selectedLog = ref<LogItem | null>(null);
const modalVisible = ref(false);

function viewLog(log: LogItem) {
  selectedLog.value = log;
  modalVisible.value = true;
}
</script>

<template>
  <div class="action-log-card">
    <div class="log-header">
      <HistoryOutlined style="color: #3b82f6; font-size: 16px" />
      <span class="log-title">Lịch sử thao tác {{ entityName ? `(${entityName})` : '' }}</span>
    </div>

    <a-table :data-source="mockLogs" :pagination="false" size="small" row-key="id">
      <a-table-column title="Thời gian" data-index="createdDate" key="createdDate" />
      <a-table-column title="Người thực hiện" data-index="userName" key="userName" />
      <a-table-column title="Hành động" data-index="action" key="action">
        <template #default="{ text }">
          <a-tag :color="text === 'CREATE' ? 'green' : text === 'UPDATE' ? 'blue' : 'red'">
            {{ text }}
          </a-tag>
        </template>
      </a-table-column>
      <a-table-column title="IP" data-index="ipAddress" key="ipAddress" />
      <a-table-column title="Chi tiết" key="detail" align="center">
        <template #default="{ record }">
          <a-button type="link" size="small" @click="viewLog(record)">
            <template #icon><EyeOutlined /></template>
          </a-button>
        </template>
      </a-table-column>
    </a-table>

    <!-- DETAIL MODAL -->
    <a-modal
      v-model:open="modalVisible"
      :title="`Chi tiết thay đổi #${selectedLog?.id}`"
      :footer="null"
      :width="600"
    >
      <div v-if="selectedLog" style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 12px">
        <div>
          <h5 style="color: #ff4d4f; margin-bottom: 6px">Dữ liệu cũ:</h5>
          <pre class="json-box">{{ selectedLog.oldValue || '(Không có)' }}</pre>
        </div>
        <div>
          <h5 style="color: #52c41a; margin-bottom: 6px">Dữ liệu mới:</h5>
          <pre class="json-box">{{ selectedLog.newValue || '(Không có)' }}</pre>
        </div>
      </div>
    </a-modal>
  </div>
</template>

<style scoped>
.action-log-card {
  background: var(--background-card);
  border-radius: 12px;
  padding: 16px;
  border: 1px solid var(--border);
  margin-top: 16px;
}

.log-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-weight: 600;
  font-size: 14px;
}

.json-box {
  background: var(--muted);
  border: 1px solid var(--border);
  padding: 10px;
  border-radius: 8px;
  font-size: 12px;
  max-height: 200px;
  overflow: auto;
}
</style>
