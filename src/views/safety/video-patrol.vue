<template>
  <PageTable
    title="视频巡查"
    add-button-text="开始巡查"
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

const cfg = formConfigs.videoPatrol

const columns = [
  idColumn,
  { title: '巡查区域', dataIndex: 'patrolArea', key: 'patrolArea', width: 160 },
  { title: '巡查人', dataIndex: 'inspector', key: 'inspector', width: 100 },
  { title: '视频时长', dataIndex: 'videoDuration', key: 'videoDuration', width: 100 },
  { title: '巡查发现', dataIndex: 'findings', key: 'findings', ellipsis: true },
  statusColumn,
  { title: '巡查时间', dataIndex: 'patrolTime', key: 'patrolTime', width: 170 },
]

const filters = [
  { name: 'patrolArea', label: '巡查区域', placeholder: '请输入' },
  { name: 'status', label: '状态', type: 'select' as const, options: [
    { label: '正常', value: '正常' }, { label: '异常', value: '异常' },
  ]},
]
</script>
