<template>
  <PageTable
    title="任务下发"
    add-button-text="下发任务"
    :columns="columns"
    :filter-fields="filters"
    :modal-title="cfg.addTitle"
    :edit-modal-title="cfg.editTitle"
    :form-fields="cfg.fields"
    :modal-width="cfg.width"
  />
</template>

<script setup lang="ts">
import PageTable from '@/components/PageTable.vue'
import { idColumn, statusColumn } from '@/config/columns'
import { formConfigs } from '@/config/formConfigs'

const cfg = formConfigs.taskDispatch

const columns = [
  idColumn,
  { title: '任务名称', dataIndex: 'taskName', key: 'taskName', width: 200 },
  { title: '任务类型', dataIndex: 'taskType', key: 'taskType', width: 100 },
  { title: '执行人', dataIndex: 'assignee', key: 'assignee', width: 120 },
  { title: '部门/班组', dataIndex: 'department', key: 'department', width: 120 },
  { title: '优先级', dataIndex: 'priority', key: 'priority', width: 80 },
  statusColumn,
  { title: '创建时间', dataIndex: 'createTime', key: 'createTime', width: 170 },
  { title: '截止时间', dataIndex: 'deadline', key: 'deadline', width: 170 },
]

const filters = [
  { name: 'taskName', label: '任务名称', placeholder: '请输入' },
  {
    name: 'taskType',
    label: '任务类型',
    type: 'select' as const,
    options: [
      { label: '日常任务', value: '日常任务' },
      { label: '应急任务', value: '应急任务' },
    ],
  },
  {
    name: 'status',
    label: '状态',
    type: 'select' as const,
    options: [
      { label: '待执行', value: '待执行' },
      { label: '进行中', value: '进行中' },
      { label: '已完成', value: '已完成' },
    ],
  },
]
</script>
