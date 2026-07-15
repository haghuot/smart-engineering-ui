<template>
  <PageTable
    title="培训管理"
    add-button-text="创建培训"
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

const cfg = formConfigs.personnelTraining

const columns = [
  idColumn,
  { title: '培训名称', dataIndex: 'trainingName', key: 'trainingName', width: 200 },
  { title: '培训讲师', dataIndex: 'trainer', key: 'trainer', width: 140 },
  { title: '应到人数', dataIndex: 'participants', key: 'participants', width: 90, align: 'center' as const },
  { title: '签到人数', dataIndex: 'signedCount', key: 'signedCount', width: 90, align: 'center' as const },
  { title: '视频留档', dataIndex: 'hasVideo', key: 'hasVideo', width: 90, align: 'center' as const },
  { title: '培训日期', dataIndex: 'trainingDate', key: 'trainingDate', width: 120 },
  statusColumn,
]

const filters = [
  { name: 'trainingName', label: '培训名称', placeholder: '请输入' },
  {
    name: 'status',
    label: '状态',
    type: 'select' as const,
    options: [
      { label: '进行中', value: '进行中' },
      { label: '已完成', value: '已完成' },
    ],
  },
]
</script>
