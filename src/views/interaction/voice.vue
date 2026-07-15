<template>
  <div>
    <h2 class="page-title">远程语音</h2>
    <a-row :gutter="24">
      <a-col :xs="24" :lg="14">
        <a-card title="对讲智能终端" style="min-height: 400px">
          <div class="voice-panel">
            <AudioOutlined class="voice-icon" />


            <a-button class="voice-btn" type="primary" size="large" disabled>
              <PhoneOutlined /> 选择在线终端发起语音对讲
            </a-button>
          </div>
        </a-card>
      </a-col>
      <a-col :xs="24" :lg="10">
        <a-card title="对讲记录">
          <a-empty description="" />
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { AudioOutlined, PhoneOutlined } from '@ant-design/icons-vue'
</script>

<style scoped>
.voice-panel {
  height: 300px; background: linear-gradient(135deg, #001529 0%, #003a70 100%);
  border-radius: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; color:#f0f0f0 ;

}
.voice-icon { font-size: 64px; margin-bottom: 16px; opacity: 0.8; }

[disabled],
[disabled]:hover {
  color: #ffffff !important;
}
</style>
