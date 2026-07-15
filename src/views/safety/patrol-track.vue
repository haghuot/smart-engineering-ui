<template>
  <PageTable
    title="巡检轨迹"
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
  { title: '巡检人', dataIndex: 'inspector', key: 'inspector', width: 100 },
  { title: '巡检路线', dataIndex: 'patrolRoute', key: 'patrolRoute', width: 180 },
  { title: '里程', dataIndex: 'distance', key: 'distance', width: 80 },
  { title: '耗时', dataIndex: 'duration', key: 'duration', width: 80 },
  { title: '检查点', dataIndex: 'checkPoints', key: 'checkPoints', width: 80, align: 'center' as const },
  statusColumn,
  { title: '巡检日期', dataIndex: 'patrolDate', key: 'patrolDate', width: 120 },
]

const filters = [
  { name: 'inspector', label: '巡检人', placeholder: '请输入' },
  { name: 'status', label: '状态', type: 'select' as const, options: [
    { label: '正常', value: '正常' }, { label: '异常', value: '异常' },
  ]},
]
</script>
