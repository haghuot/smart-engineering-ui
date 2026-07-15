<template>
  <PageTable
    title="人员登记"
    add-button-text="添加人员"
    :columns="columns"
    :filter-fields="filters"
    :modal-title="cfg.addTitle"
    :edit-modal-title="cfg.editTitle"
    :form-fields="cfg.fields"
  />
</template>

<script setup lang="ts">
import PageTable from '@/components/PageTable.vue'
import { idColumn, statusColumn, statusFilter } from '@/config/columns'
import { formConfigs } from '@/config/formConfigs'

const cfg = formConfigs.personnelRegister

const columns = [
  idColumn,
  { title: '姓名', dataIndex: 'name', key: 'name', width: 100 },
  { title: '身份证号', dataIndex: 'idCard', key: 'idCard', width: 180 },
  { title: '联系电话', dataIndex: 'phone', key: 'phone', width: 130 },
  { title: '所属部门', dataIndex: 'department', key: 'department', width: 120 },
  { title: '所属班组', dataIndex: 'team', key: 'team', width: 100 },
  { title: '岗位', dataIndex: 'position', key: 'position', width: 120 },
  statusColumn,
  { title: '入职日期', dataIndex: 'entryDate', key: 'entryDate', width: 120 },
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
  statusFilter,
]
</script>
