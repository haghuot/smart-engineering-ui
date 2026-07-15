<script lang="ts">
import type { TableColumnType } from 'ant-design-vue'
import type { FormField } from '@/components/FormModal.vue'

export interface FilterField {
  name: string
  label: string
  type?: 'input' | 'select'
  placeholder?: string
  options?: { label: string; value: string }[]
}

export interface PageTableProps {
  title?: string
  columns: TableColumnType[]
  filterFields?: FilterField[]
  addButtonText?: string
  showAdd?: boolean
  showActions?: boolean
  /** 弹窗配置 */
  modalTitle?: string
  editModalTitle?: string
  formFields?: FormField[]
  modalWidth?: number
}
</script>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { SearchOutlined, PlusOutlined, ReloadOutlined } from '@ant-design/icons-vue'
import FormModal from '@/components/FormModal.vue'

const props = withDefaults(defineProps<PageTableProps>(), {
  filterFields: () => [],
  addButtonText: '添加',
  showAdd: true,
  showActions: true,
  formFields: () => [],
  modalTitle: '添加',
  editModalTitle: '编辑',
  modalWidth: 640,
})

const modalOpen = ref(false)
const modalMode = ref<'add' | 'edit'>('add')

const currentTitle = computed(() =>
  modalMode.value === 'edit' ? props.editModalTitle : props.modalTitle,
)

const tableColumns = computed(() => {
  if (!props.showActions) return props.columns
  return [
    ...props.columns,
    {
      title: '操作',
      key: 'action',
      width: 150,
      fixed: 'right' as const,
    },
  ]
})

const hasForm = computed(() => props.formFields.length > 0)

function openAdd() {
  if (!hasForm.value) return
  modalMode.value = 'add'
  modalOpen.value = true
}

function openEdit() {
  if (!hasForm.value) return
  modalMode.value = 'edit'
  modalOpen.value = true
}
</script>

<template>
  <div>
    <h2 v-if="title" class="page-title">{{ title }}</h2>

    <a-form v-if="filterFields.length" layout="inline" class="filter-form">
      <a-form-item v-for="field in filterFields" :key="field.name" :label="field.label">
        <a-select
          v-if="field.type === 'select'"
          :placeholder="field.placeholder || '请选择'"
          allow-clear
          style="width: 160px"
          :options="field.options"
        />
        <a-input
          v-else
          :placeholder="field.placeholder || '请输入'"
          allow-clear
          style="width: 160px"
        />
      </a-form-item>
      <a-form-item>
        <a-space>
          <a-button><ReloadOutlined /> 重置</a-button>
          <a-button type="primary" ghost><SearchOutlined /> 查询</a-button>
        </a-space>
      </a-form-item>
    </a-form>

    <div v-if="showAdd" class="toolbar">
      <a-button type="primary" @click="openAdd"><PlusOutlined /> {{ addButtonText }}</a-button>
    </div>

    <a-table
      :columns="tableColumns"
      :data-source="[]"
      :scroll="{ x: 'max-content' }"
      :pagination="{
        total: 0,
        showSizeChanger: true,
        showQuickJumper: true,
        showTotal: (total: number) => `共 ${total} 条`,
      }"
    >
      <template v-if="showActions" #bodyCell="{ column }">
        <template v-if="column.key === 'action'">
          <a-space>
            <a @click="openEdit">编辑</a>
            <a-popconfirm title="确定删除吗？">
              <a style="color: #ff4d4f">删除</a>
            </a-popconfirm>
          </a-space>
        </template>
      </template>

      <template #emptyText>

      </template>
    </a-table>

    <FormModal
      v-if="hasForm"
      v-model:open="modalOpen"
      :title="currentTitle"
      :fields="formFields"
      :width="modalWidth"
      :mode="modalMode"
    />
  </div>
</template>

<style scoped>
.filter-form {
  margin-bottom: 16px;
}

.toolbar {
  margin-bottom: 16px;
  display: flex;
  justify-content: flex-end;
}
</style>
