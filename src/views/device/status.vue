<template>
  <div>
    <h2 class="page-title">设备状态管理</h2>
    <p class="page-desc">监控设备在线状态</p>
    <a-row :gutter="[16, 16]" style="margin-bottom: 24px">
      <a-col :xs="24" :sm="8">
        <a-card>
          <div class="stat-center">
            <a-progress type="dashboard" :percent="0" :format="() => '-'" />
            <p class="stat-label">总体在线率</p>
          </div>
        </a-card>
      </a-col>
      <a-col :xs="24" :sm="8">
        <a-card>
          <div class="stat-center">
            <CheckCircleOutlined class="stat-icon success" />
            <p class="stat-value">-</p>
            <p class="stat-label">在线设备</p>
          </div>
        </a-card>
      </a-col>
      <a-col :xs="24" :sm="8">
        <a-card>
          <div class="stat-center">
            <CloseCircleOutlined class="stat-icon danger" />
            <p class="stat-value">-</p>
            <p class="stat-label">离线设备</p>
          </div>
        </a-card>
      </a-col>
    </a-row>
    <a-row :gutter="[16, 16]">
      <a-col :xs="24" :lg="12">
        <a-card title="各类型设备状态" size="small">
          <a-table :columns="typeColumns" :data-source="[]" size="small" :pagination="false">

          </a-table>
        </a-card>
      </a-col>
      <a-col :xs="24" :lg="12">
        <a-card title="最近离线设备" size="small">
          <a-table :columns="offlineColumns" :data-source="[]" size="small" :pagination="false">

          </a-table>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons-vue'

const typeColumns = [
  { title: '设备类型', dataIndex: 'type' },
  { title: '总数', dataIndex: 'total', width: 60, align: 'center' as const },
  { title: '在线', dataIndex: 'online', width: 60, align: 'center' as const },
  { title: '离线', dataIndex: 'offline', width: 60, align: 'center' as const },
  { title: '在线率', dataIndex: 'rate', width: 120 },
]

const offlineColumns = [
  { title: '设备名称', dataIndex: 'deviceName', width: 120 },
  { title: '类型', dataIndex: 'deviceType', width: 110 },
  { title: '离线时间', dataIndex: 'offlineTime', width: 170 },
  { title: '离线时长', dataIndex: 'duration', width: 80 },
]
</script>

<style scoped>
.stat-center { text-align: center; padding: 20px 0; }
.stat-icon { font-size: 36px; }
.stat-icon.success { color: #52c41a; }
.stat-icon.danger { color: #ff4d4f; }
.stat-value { font-size: 28px; font-weight: 600; margin: 8px 0; }
.stat-label { color: #666; }
</style>
