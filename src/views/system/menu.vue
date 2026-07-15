<template>
  <PageTable
    title="菜单管理"
    add-button-text="添加菜单"
    :columns="columns"
    :filter-fields="[statusFilter]"
    :modal-title="cfg.addTitle"
    :edit-modal-title="cfg.editTitle"
    :form-fields="cfg.fields"
  />
</template>

<script setup lang="ts">
import PageTable from '@/components/PageTable.vue'
import { idColumn, statusColumn, createTimeColumn, statusFilter } from '@/config/columns'
import { formConfigs } from '@/config/formConfigs'

const cfg = formConfigs.systemMenu

const columns = [
  idColumn,
  { title: '菜单名称', dataIndex: 'menuName', key: 'menuName', width: 140 },
  { title: '菜单编码', dataIndex: 'menuCode', key: 'menuCode', width: 160 },
  { title: '上级菜单', dataIndex: 'parentMenu', key: 'parentMenu', width: 120 },
  { title: '排序', dataIndex: 'sort', key: 'sort', width: 70, align: 'center' as const },
  statusColumn, createTimeColumn,
]
</script>
