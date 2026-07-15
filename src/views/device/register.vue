<template>
  <PageTable
    title="设备登记"
    add-button-text="添加设备"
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

const cfg = formConfigs.deviceRegister

const columns = [
  idColumn,
  { title: '设备名称', dataIndex: 'deviceName', key: 'deviceName', width: 120 },
  { title: '设备编码', dataIndex: 'deviceCode', key: 'deviceCode', width: 140 },
  { title: '设备类型', dataIndex: 'deviceType', key: 'deviceType', width: 120 },
  { title: '绑定用户', dataIndex: 'bindUser', key: 'bindUser', width: 100 },
  { title: 'IP地址', dataIndex: 'ipAddress', key: 'ipAddress', width: 130 },
  statusColumn,
  { title: '注册时间', dataIndex: 'registerTime', key: 'registerTime', width: 170 },
]

const filters = [
  { name: 'deviceName', label: '设备名称', placeholder: '请输入' },
  { name: 'deviceType', label: '设备类型', type: 'select' as const, options: [
    { label: '智能安全帽', value: '智能安全帽' }, { label: '监控摄像头', value: '监控摄像头' },
  ]},
  { name: 'status', label: '状态', type: 'select' as const, options: [
    { label: '在线', value: '在线' }, { label: '离线', value: '离线' },
  ]},
]
</script>
