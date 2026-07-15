<template>
  <div>
    <h2 class="page-title">出勤记录</h2>
    <a-tabs>
      <a-tab-pane key="detail" tab="考勤明细">
        <PageTable :columns="columns" :filter-fields="filters" :show-add="false" />
      </a-tab-pane>
      <a-tab-pane key="daily" tab="日考勤">
        <PageTable :columns="columns" :filter-fields="filters" :show-add="false" />
      </a-tab-pane>
      <a-tab-pane key="monthly" tab="月考勤">
        <PageTable :columns="columns" :filter-fields="filters" :show-add="false" />
      </a-tab-pane>
      <a-tab-pane key="org" tab="组织架构统计">
        <PageTable :columns="columns" :filter-fields="filters" :show-add="false" />
      </a-tab-pane>
    </a-tabs>
  </div>
</template>

<script setup lang="ts">
import PageTable from '@/components/PageTable.vue'
import { idColumn, statusColumn } from '@/config/columns'

const columns = [
  idColumn,
  { title: '姓名', dataIndex: 'name', key: 'name', width: 100 },
  { title: '部门', dataIndex: 'department', key: 'department', width: 120 },
  { title: '班组', dataIndex: 'team', key: 'team', width: 100 },
  { title: '签到时间', dataIndex: 'checkInTime', key: 'checkInTime', width: 170 },
  { title: '签退时间', dataIndex: 'checkOutTime', key: 'checkOutTime', width: 170 },
  { title: '工时', dataIndex: 'duration', key: 'duration', width: 80 },
  { title: '考勤方式', dataIndex: 'method', key: 'method', width: 100 },
  statusColumn,
]

const filters = [
  { name: 'name', label: '姓名', placeholder: '请输入姓名' },
  {
    name: 'department',
    label: '部门',
    type: 'select' as const,
    options: [
      { label: '工程部', value: '工程部' },
      { label: '监理部', value: '监理部' },
    ],
  },
  {
    name: 'status',
    label: '状态',
    type: 'select' as const,
    options: [
      { label: '正常', value: '正常' },
      { label: '异常', value: '异常' },
    ],
  },
]
</script>
