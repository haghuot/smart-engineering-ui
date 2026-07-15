<template>
  <PageTable
    title="培训考勤"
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
  { title: '培训名称', dataIndex: 'trainingName', key: 'trainingName', width: 200 },
  { title: '学员', dataIndex: 'trainee', key: 'trainee', width: 100 },
  { title: '部门', dataIndex: 'department', key: 'department', width: 120 },
  { title: '签到时间', dataIndex: 'signInTime', key: 'signInTime', width: 170 },
  { title: '签退时间', dataIndex: 'signOutTime', key: 'signOutTime', width: 170 },
  statusColumn,
]

const filters = [
  { name: 'trainingName', label: '培训名称', placeholder: '请输入' },
  { name: 'status', label: '状态', type: 'select' as const, options: [
    { label: '正常', value: '正常' }, { label: '异常', value: '异常' },
  ]},
]
</script>
