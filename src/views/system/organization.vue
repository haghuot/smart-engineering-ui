<template>
  <div>
    <h2 class="page-title">组织架构</h2>
    <p class="page-desc">人员组织架构管理、班组管理等</p>
    <a-row :gutter="24">
      <a-col :xs="24" :lg="10">
        <a-card title="组织架构树">
          <template #extra>
            <a-button type="primary" size="small" @click="openAdd">
              <PlusOutlined /> 添加
            </a-button>
          </template>
          <a-empty description="" style="min-height: 360px" />
        </a-card>
      </a-col>
      <a-col :xs="24" :lg="14">
        <a-card title="组织详情">
          <template #extra>
            <a-button type="link" @click="openEdit"><EditOutlined /> 编辑</a-button>
            <a-popconfirm title="确定删除该组织吗？">
              <a-button type="link" danger><DeleteOutlined /> 删除</a-button>
            </a-popconfirm>
          </template>
          <a-descriptions bordered :column="2" size="small">
            <a-descriptions-item label="组织名称">-</a-descriptions-item>
            <a-descriptions-item label="上级组织">-</a-descriptions-item>
            <a-descriptions-item label="组织类型">-</a-descriptions-item>
            <a-descriptions-item label="负责人">-</a-descriptions-item>
            <a-descriptions-item label="人员数量">-</a-descriptions-item>
            <a-descriptions-item label="状态">-</a-descriptions-item>
            <a-descriptions-item label="创建时间" :span="2">-</a-descriptions-item>
            <a-descriptions-item label="备注" :span="2">-</a-descriptions-item>
          </a-descriptions>
        </a-card>
      </a-col>
    </a-row>
    <FormModal
      v-model:open="modalOpen"
      :title="modalMode === 'edit' ? cfg.editTitle : cfg.addTitle"
      :fields="cfg.fields"
      :mode="modalMode"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons-vue'
import FormModal from '@/components/FormModal.vue'
import { formConfigs } from '@/config/formConfigs'

const cfg = formConfigs.systemOrg
const modalOpen = ref(false)
const modalMode = ref<'add' | 'edit'>('add')

function openAdd() { modalMode.value = 'add'; modalOpen.value = true }
function openEdit() { modalMode.value = 'edit'; modalOpen.value = true }
</script>
