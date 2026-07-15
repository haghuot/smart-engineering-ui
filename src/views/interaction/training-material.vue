<template>
  <PageTable
    title="培训资料管理"
    add-button-text="上传资料"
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

const cfg = formConfigs.trainingMaterial

const columns = [
  idColumn,
  { title: '资料名称', dataIndex: 'materialName', key: 'materialName', width: 200 },
  { title: '分类', dataIndex: 'category', key: 'category', width: 120 },
  { title: '文件类型', dataIndex: 'fileType', key: 'fileType', width: 90 },
  { title: '文件大小', dataIndex: 'fileSize', key: 'fileSize', width: 90 },
  { title: '上传人', dataIndex: 'uploader', key: 'uploader', width: 100 },
  statusColumn,
  { title: '上传时间', dataIndex: 'uploadTime', key: 'uploadTime', width: 170 },
]

const filters = [
  { name: 'materialName', label: '资料名称', placeholder: '请输入' },
  { name: 'category', label: '分类', type: 'select' as const, options: [
    { label: '安全培训', value: '安全培训' }, { label: '操作规范', value: '操作规范' }, { label: '应急演练', value: '应急演练' },
  ]},
]
</script>
