<script setup lang="ts">
import { ref, computed } from "vue";
import {
  DownloadOutlined,
  ReloadOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons-vue";

export interface TableColumn {
  field: string;
  header: string;
  width?: number | string;
  sortable?: boolean;
  align?: "left" | "center" | "right";
  hidden?: boolean;
}

export interface RowAction {
  key: string;
  label?: string;
  icon?: string;
  severity?: "primary" | "warning" | "danger" | "info";
  onClick?: (record: any, index: number) => void;
}

const props = withDefaults(
  defineProps<{
    id?: string;
    data: any[];
    columns: TableColumn[];
    loading?: boolean;
    rowActions?: RowAction[];
    enableSelection?: boolean;
    showIndexList?: boolean;
  }>(),
  {
    id: "vue-custom-table",
    loading: false,
    enableSelection: false,
    showIndexList: false,
  }
);

const emit = defineEmits(["refresh", "selectionChange"]);

const density = ref<"small" | "middle" | "large">("middle");
const selectedRowKeys = ref<(string | number)[]>([]);

const visibleCols = computed(() => props.columns.filter((c) => !c.hidden));

const antColumns = computed(() => {
  const cols: any[] = [];
  if (props.showIndexList) {
    cols.push({
      title: "#",
      key: "index",
      width: 60,
      align: "center",
      customRender: ({ index }: { index: number }) => index + 1,
    });
  }

  props.columns.forEach((c) => {
    if (!c.hidden) {
      cols.push({
        title: c.header,
        dataIndex: c.field,
        key: c.field,
        width: c.width,
        align: c.align || "left",
        sorter: c.sortable ? (a: any, b: any) => (a[c.field] > b[c.field] ? 1 : -1) : undefined,
      });
    }
  });

  if (props.rowActions && props.rowActions.length > 0) {
    cols.push({
      title: "Thao tác",
      key: "actions",
      width: 120,
      align: "center",
    });
  }

  return cols;
});

const rowSelection = computed(() => {
  if (!props.enableSelection) return undefined;
  return {
    selectedRowKeys: selectedRowKeys.value,
    onChange: (keys: (string | number)[], rows: any[]) => {
      selectedRowKeys.value = keys;
      emit("selectionChange", rows);
    },
  };
});

function exportCSV() {
  const headers = visibleCols.value.map((c) => `"${c.header}"`).join(",");
  const rows = props.data.map((row) =>
    visibleCols.value.map((c) => `"${String(row[c.field] ?? "").replace(/"/g, '""')}"`).join(",")
  );
  const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + [headers, ...rows].join("\n");
  const link = document.createElement("a");
  link.setAttribute("href", encodeURI(csvContent));
  link.setAttribute("download", `${props.id}_export.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
</script>

<template>
  <div class="vue-table-custom">
    <!-- TOOLBAR -->
    <div class="table-toolbar">
      <div class="toolbar-left">
        <slot name="toolbar-left"></slot>
      </div>

      <div class="toolbar-right">
        <!-- DENSITY -->
        <a-radio-group v-model:value="density" size="small">
          <a-radio-button value="small">Mini</a-radio-button>
          <a-radio-button value="middle">Vừa</a-radio-button>
          <a-radio-button value="large">Rộng</a-radio-button>
        </a-radio-group>

        <!-- EXPORT -->
        <a-button size="small" @click="exportCSV">
          <template #icon><DownloadOutlined /></template>
          Xuất file
        </a-button>

        <!-- REFRESH -->
        <a-button size="small" @click="emit('refresh')">
          <template #icon><ReloadOutlined /></template>
        </a-button>
      </div>
    </div>

    <!-- TABLE -->
    <a-table
      :columns="antColumns"
      :data-source="data"
      :loading="loading"
      :row-selection="rowSelection"
      :size="density"
      :pagination="{ pageSize: 10, showSizeChanger: true, pageSizeOptions: ['10', '20', '50'] }"
      row-key="id"
      bordered
    >
      <!-- Custom Body Rendering -->
      <template #bodyCell="{ column, record, index }">
        <template v-if="column.key === 'actions'">
          <div style="display: flex; gap: 8px; justify-content: center">
            <a-button
              v-for="act in rowActions"
              :key="act.key"
              size="small"
              :danger="act.severity === 'danger'"
              :type="act.severity === 'primary' ? 'primary' : 'default'"
              @click="act.onClick?.(record, index)"
            >
              <template v-if="act.key === 'edit'"><EditOutlined /></template>
              <template v-else-if="act.key === 'delete'"><DeleteOutlined /></template>
              <template v-else>{{ act.label }}</template>
            </a-button>
          </div>
        </template>
      </template>
    </a-table>
  </div>
</template>

<style scoped>
.vue-table-custom {
  background: var(--background-card);
  border-radius: 12px;
  padding: 16px;
  border: 1px solid var(--border);
}

.table-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  gap: 12px;
  flex-wrap: wrap;
}

.toolbar-left,
.toolbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>
