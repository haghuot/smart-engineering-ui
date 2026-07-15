<template>
  <PageTable
    title="审计日志"
    :show-add="false"
    :columns="columns"
    :filter-fields="filters"
  />
</template>

<script setup lang="ts">
import PageTable from '@/components/PageTable.vue'
import { idColumn } from '@/config/columns'

const columns = [
  idColumn,
  { title: '操作人', dataIndex: 'operator', key: 'operator', width: 100 },
  { title: '操作模块', dataIndex: 'module', key: 'module', width: 120 },
  { title: '操作内容', dataIndex: 'action', key: 'action', width: 120 },
  { title: 'IP地址', dataIndex: 'ip', key: 'ip', width: 130 },
  { title: '状态', dataIndex: 'status', key: 'status', width: 80 },
  { title: '操作时间', dataIndex: 'operateTime', key: 'operateTime', width: 170 },
]

const filters = [
  { name: 'operator', label: '操作人', placeholder: '请输入' },
  { name: 'module', label: '操作模块', type: 'select' as const, options: [
    { label: '角色管理', value: '角色管理' }, { label: '人员登记', value: '人员登记' },
    { label: '任务下发', value: '任务下发' }, { label: '系统管理', value: '系统管理' },
  ]},
]
</script>
