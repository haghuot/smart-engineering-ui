<template>
  <div>
    <h2 class="page-title">智能识别</h2>
    <a-row :gutter="[12, 12]" style="margin-bottom: 24px">
      <a-col v-for="item in aiTypes" :key="item" :xs="12" :sm="8" :md="6" :lg="4" :xl="2">
        <a-card size="small" hoverable>
          <a-statistic :title="item" value="-" suffix="次" />
        </a-card>
      </a-col>
    </a-row>
    <PageTable :show-add="false" :columns="columns" :filter-fields="filters" />
  </div>
</template>

<script setup lang="ts">
import PageTable from '@/components/PageTable.vue'
import { idColumn, statusColumn } from '@/config/columns'

const aiTypes = ["未戴安全帽","未穿反光衣","明火检测","吸烟行为","边坡风险","违规堆放","非作业进入","未系安全带","区域入侵","车辆违停"]

const columns = [
  idColumn,
  { title: '识别类型', dataIndex: 'detectType', key: 'detectType', width: 120 },
  { title: '位置', dataIndex: 'location', key: 'location', width: 140 },
  { title: '置信度', dataIndex: 'confidence', key: 'confidence', width: 90 },
  { title: '截图', dataIndex: 'snapshot', key: 'snapshot', width: 80 },
  statusColumn,
  { title: '识别时间', dataIndex: 'detectTime', key: 'detectTime', width: 170 },
]

const filters = [
  { name: 'detectType', label: '识别类型', type: 'select' as const, options: aiTypes.map((t) => ({ label: t, value: t })) },
  { name: 'status', label: '状态', type: 'select' as const, options: [
    { label: '待处理', value: '待处理' }, { label: '已处理', value: '已处理' },
  ]},
]
</script>
