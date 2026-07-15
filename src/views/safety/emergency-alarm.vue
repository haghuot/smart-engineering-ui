<template>
  <PageTable
    title="应急报警"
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
  { title: '报警类型', dataIndex: 'alarmType', key: 'alarmType', width: 120 },
  { title: '报警级别', dataIndex: 'alarmLevel', key: 'alarmLevel', width: 90 },
  { title: '位置', dataIndex: 'location', key: 'location', width: 140 },
  { title: '上报人', dataIndex: 'reporter', key: 'reporter', width: 100 },
  { title: '描述', dataIndex: 'description', key: 'description', ellipsis: true },
  statusColumn,
  { title: '报警时间', dataIndex: 'alarmTime', key: 'alarmTime', width: 170 },
]

const filters = [
  { name: 'alarmType', label: '报警类型', type: 'select' as const, options: [
    { label: '人员受伤', value: '人员受伤' }, { label: '设备故障', value: '设备故障' }, { label: '火灾预警', value: '火灾预警' },
  ]},
  { name: 'status', label: '状态', type: 'select' as const, options: [
    { label: '待处理', value: '待处理' }, { label: '已处理', value: '已处理' },
  ]},
]
</script>
