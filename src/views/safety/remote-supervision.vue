<template>
  <div>
    <h2 class="page-title">远程监督</h2>
    <p class="page-desc">控制 APP 端摄像头实时回传数据流，进行远程视频监控</p>
    <a-row :gutter="[16, 16]">
      <a-col v-for="n in 4" :key="n" :xs="24" :sm="12" :lg="6">
        <a-card hoverable>
          <div class="video-placeholder">
            <VideoCameraOutlined class="video-icon" />
            <span class="video-tip">实时画面区域</span>
          </div>
          <a-card-meta
            :title="`摄像头-${String(n).padStart(2, '0')}`"
            description="位置：- · 使用人：-"
          />
          <a-button type="primary" block style="margin-top: 12px">
            <PlayCircleOutlined /> 开始监督
          </a-button>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { VideoCameraOutlined, PlayCircleOutlined } from '@ant-design/icons-vue'
</script>

<style scoped>
.video-placeholder {
  height: 180px; background: #001529; border-radius: 4px 4px 0 0; margin: -24px -24px 16px;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  color: rgba(255, 255, 255, 0.45);
}
.video-icon { font-size: 48px; margin-bottom: 8px; }
.video-tip { font-size: 13px; }
</style>
