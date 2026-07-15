<template>
  <PageTable
    title="数据字典"
    add-button-text="添加字典"
    :columns="columns"
    :filter-fields="[statusFilter]"
    :modal-title="cfg.addTitle"
    :edit-modal-title="cfg.editTitle"
    :form-fields="cfg.fields"
  />
</template>

<script setup lang="ts">
import PageTable from '@/components/PageTable.vue'
import { idColumn, statusColumn, createTimeColumn, remarkColumn, statusFilter } from '@/config/columns'
import { formConfigs } from '@/config/formConfigs'

const cfg = formConfigs.systemDict

const columns = [
  idColumn,
  { title: '字典名称', dataIndex: 'dictName', key: 'dictName', width: 140 },
  { title: '字典编码', dataIndex: 'dictCode', key: 'dictCode', width: 160 },
  { title: '字典类型', dataIndex: 'dictType', key: 'dictType', width: 120 },
  statusColumn, remarkColumn, createTimeColumn,
]
</script>
