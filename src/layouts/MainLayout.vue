<template>
  <a-layout class="main-layout">
    <a-layout-sider
      v-model:collapsed="collapsed"
      :trigger="null"
      collapsible
      :width="220"
      class="layout-sider"
    >
      <div class="logo">{{ collapsed ? '监管' : '智能工程监管平台' }}</div>
      <a-menu
        theme="dark"
        mode="inline"
        :selected-keys="[selectedKey]"
        :open-keys="openKeys"
        :items="menuItems"
        @click="handleMenuClick"
        @open-change="(keys: string[]) => (openKeys = keys)"
      />
      <div class="collapse-btn" @click="collapsed = !collapsed">
        <MenuUnfoldOutlined v-if="collapsed" />
        <MenuFoldOutlined v-else />
        <span v-if="!collapsed" class="collapse-text">收起</span>
      </div>
    </a-layout-sider>

    <a-layout :style="{ marginLeft: collapsed ? '80px' : '220px' }" class="layout-main">
      <a-layout-header class="layout-header">
        <a-breadcrumb>
          <a-breadcrumb-item>首页</a-breadcrumb-item>
          <a-breadcrumb-item v-for="item in breadcrumbs" :key="item">{{ item }}</a-breadcrumb-item>
        </a-breadcrumb>
        <a-dropdown>
          <div class="user-info">
            <a-avatar :style="{ backgroundColor: '#1677ff' }">
              <template #icon><UserOutlined /></template>
            </a-avatar>
            <span>admin</span>
          </div>
          <template #overlay>
            <a-menu>
              <a-menu-item key="profile"><UserOutlined /> 个人中心</a-menu-item>
              <a-menu-divider />
              <a-menu-item key="logout" danger><LogoutOutlined /> 退出登录</a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </a-layout-header>

      <a-layout-content class="layout-content">
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup lang="ts">
import { computed, h, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  DashboardOutlined,
  TeamOutlined,
  ScheduleOutlined,
  SafetyCertificateOutlined,
  RobotOutlined,
  DesktopOutlined,
  SettingOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  LogoutOutlined,
} from '@ant-design/icons-vue'
import { menuConfig, findBreadcrumb, findMenuKey, findOpenKeys, findPathByKey } from '@/config/menu'
import type { MenuProps } from 'ant-design-vue'

const iconMap: Record<string, unknown> = {
  DashboardOutlined,
  TeamOutlined,
  ScheduleOutlined,
  SafetyCertificateOutlined,
  RobotOutlined,
  DesktopOutlined,
  SettingOutlined,
}

const route = useRoute()
const router = useRouter()
const collapsed = ref(false)
const openKeys = ref<string[]>(findOpenKeys(route.path))

const selectedKey = computed(() => findMenuKey(route.path))
const breadcrumbs = computed(() => findBreadcrumb(route.path))

watch(
  () => route.path,
  (path) => {
    openKeys.value = findOpenKeys(path)
  },
)

const menuItems = computed<MenuProps['items']>(() =>
  menuConfig.map((item) => {
    if (item.children) {
      return {
        key: item.key,
        icon: item.icon ? () => h(iconMap[item.icon!] as object) : undefined,
        label: item.label,
        children: item.children.map((child) => ({
          key: child.key,
          label: child.label,
        })),
      }
    }
    return {
      key: item.key,
      icon: item.icon ? () => h(iconMap[item.icon!] as object) : undefined,
      label: item.label,
    }
  }),
)

function handleMenuClick({ key }: { key: string }) {
  const path = findPathByKey(key)
  if (path) router.push(path)
}
</script>

<style scoped>
.main-layout {
  min-height: 100vh;
}

.layout-sider {
  overflow: auto;
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
}

.logo {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  padding: 0 16px;
}

.collapse-btn {
  position: absolute;
  bottom: 0;
  width: 100%;
  padding: 12px 0;
  text-align: center;
  color: rgba(255, 255, 255, 0.65);
  cursor: pointer;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.collapse-text {
  margin-left: 8px;
}

.layout-main {
  transition: margin-left 0.2s;
}

.layout-header {
  padding: 0 24px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 10;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.layout-content {
  margin: 16px;
  padding: 24px;
  background: #fff;
  border-radius: 8px;
  min-height: calc(100vh - 64px - 32px);
}
</style>
