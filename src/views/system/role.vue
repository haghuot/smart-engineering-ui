<template>
  <PageTable
    add-button-text="添加角色"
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

const cfg = formConfigs.systemRole

const columns = [
  idColumn,
  { title: '角色名称', dataIndex: 'roleName', key: 'roleName', width: 140 },
  { title: '角色编码', dataIndex: 'roleCode', key: 'roleCode', width: 140 },
  { title: '排序', dataIndex: 'sort', key: 'sort', width: 70, align: 'center' as const },
  statusColumn, remarkColumn, createTimeColumn,
]
</script>
