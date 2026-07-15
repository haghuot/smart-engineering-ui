<template>
  <PageTable
    title="安全履职"
    add-button-text="上传履职记录"
    :columns="columns"
    :filter-fields="filters"
    :modal-title="cfg.addTitle"
    :edit-modal-title="cfg.editTitle"
    :form-fields="cfg.fields"
  />
</template>

<script setup lang="ts">
import PageTable from '@/components/PageTable.vue'
import { idColumn, statusColumn } from '@/config/columns'
import { formConfigs } from '@/config/formConfigs'

const cfg = formConfigs.safetyDuty

const columns = [
  idColumn,
  { title: '履职人', dataIndex: 'dutyPerson', key: 'dutyPerson', width: 100 },
  { title: '履职类型', dataIndex: 'dutyType', key: 'dutyType', width: 140 },
  { title: '所属部门', dataIndex: 'department', key: 'department', width: 120 },
  { title: '附件数', dataIndex: 'attachments', key: 'attachments', width: 80, align: 'center' as const },
  statusColumn,
  { title: '提交时间', dataIndex: 'submitTime', key: 'submitTime', width: 170 },
]

const filters = [
  { name: 'dutyPerson', label: '履职人', placeholder: '请输入' },
  { name: 'status', label: '状态', type: 'select' as const, options: [
    { label: '正常', value: '正常' }, { label: '待处理', value: '待处理' },
  ]},
]
</script>
