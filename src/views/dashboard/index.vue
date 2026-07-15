<template>
  <div>
    <h2 class="page-title">驾驶舱 </h2>
    <a-row :gutter="[16, 16]">
      <a-col v-for="item in statCards" :key="item.title" :xs="24" :sm="12" :lg="6">
        <a-card hoverable>
          <a-statistic :title="item.title" :value="item.value" :suffix="item.suffix" />
          <div class="stat-icon" :style="{ color: item.color }">
            <component :is="item.icon" />
          </div>
        </a-card>
      </a-col>
    </a-row>
    <a-row :gutter="[16, 16]" style="margin-top: 16px">
      <a-col :xs="24" :lg="14">
        <a-card title="近期预警记录" size="small">
          <a-table :columns="alarmColumns" :data-source="[]" size="small" :pagination="false">

          </a-table>
        </a-card>
      </a-col>
      <a-col :xs="24" :lg="10">
        <a-card title="任务完成概况" size="small">
          <a-table :columns="taskColumns" :data-source="[]" size="small" :pagination="false">

          </a-table>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import {
  TeamOutlined,
  SafetyCertificateOutlined,
  AlertOutlined,
  DesktopOutlined,
} from '@ant-design/icons-vue'

const statCards = [
  { title: '在岗人员', value: '-', suffix: '人', icon: TeamOutlined, color: '#1677ff' },
  { title: '今日出勤率', value: '-', suffix: '%', icon: SafetyCertificateOutlined, color: '#52c41a' },
  { title: '待处理预警', value: '-', suffix: '条', icon: AlertOutlined, color: '#faad14' },
  { title: '设备在线率', value: '-', suffix: '%', icon: DesktopOutlined, color: '#722ed1' },
]

const alarmColumns = [
  { title: '预警类型', dataIndex: 'type', width: 120 },
  { title: '位置/对象', dataIndex: 'location' },
  { title: '时间', dataIndex: 'time', width: 170 },
  { title: '状态', dataIndex: 'status', width: 80 },
]

const taskColumns = [
  { title: '任务类型', dataIndex: 'name' },
  { title: '总数', dataIndex: 'total', width: 60, align: 'center' as const },
  { title: '已完成', dataIndex: 'completed', width: 70, align: 'center' as const },
  { title: '完成率', dataIndex: 'rate', width: 80, align: 'center' as const },
]
</script>

<style scoped>
:deep(.ant-card-body) { position: relative; }
.stat-icon { position: absolute; top: 24px; right: 24px; font-size: 32px; opacity: 0.8; }
</style>
