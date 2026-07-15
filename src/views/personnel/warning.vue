<template>
  <PageTable
    title="人员预警"
    :show-add="false"
    :columns="columns"
    :filter-fields="filters"
  />
</template>

<script setup lang="ts">
import PageTable from '@/components/PageTable.vue'
import { idColumn, statusColumn } from '@/config/columns'

const columns = [
  idColumn,
  { title: '预警类型', dataIndex: 'warningType', key: 'warningType', width: 130 },
  { title: '预警对象', dataIndex: 'targetName', key: 'targetName', width: 100 },
  { title: '所属部门', dataIndex: 'department', key: 'department', width: 120 },
  { title: '预警描述', dataIndex: 'description', key: 'description', ellipsis: true },
  statusColumn,
  { title: '创建时间', dataIndex: 'createTime', key: 'createTime', width: 170 },
]

const filters = [
  {
    name: 'warningType',
    label: '预警类型',
    type: 'select' as const,
    options: [
      { label: '人员登记预警', value: '人员登记预警' },
      { label: '未出勤预警', value: '未出勤预警' },
      { label: '超龄预警', value: '超龄预警' },
    ],
  },
  {
    name: 'status',
    label: '状态',
    type: 'select' as const,
    options: [
      { label: '待处理', value: '待处理' },
      { label: '已处理', value: '已处理' },
    ],
  },
]
</script>
