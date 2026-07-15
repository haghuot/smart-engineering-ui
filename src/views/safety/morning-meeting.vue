<template>
  <PageTable
    title="安全晨会"
    add-button-text="创建晨会"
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

const cfg = formConfigs.morningMeeting

const columns = [
  idColumn,
  { title: '会议主题', dataIndex: 'meetingTitle', key: 'meetingTitle', width: 180 },
  { title: '主持人', dataIndex: 'host', key: 'host', width: 100 },
  { title: '参会人数', dataIndex: 'participants', key: 'participants', width: 90, align: 'center' as const },
  { title: '所属班组', dataIndex: 'department', key: 'department', width: 120 },
  { title: '时长', dataIndex: 'duration', key: 'duration', width: 80 },
  statusColumn,
  { title: '会议时间', dataIndex: 'meetingDate', key: 'meetingDate', width: 170 },
]

const filters = [
  { name: 'department', label: '班组', type: 'select' as const, options: [
    { label: 'A班组', value: 'A班组' }, { label: 'B班组', value: 'B班组' }, { label: 'C班组', value: 'C班组' },
  ]},
  { name: 'status', label: '状态', type: 'select' as const, options: [
    { label: '正常', value: '正常' }, { label: '异常', value: '异常' },
  ]},
]
</script>
