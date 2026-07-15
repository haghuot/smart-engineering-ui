# 智能工程监管平台 - 前端 UI

Vue 3 + Vite + Ant Design Vue 纯 UI 页面，不含业务数据，用于页面设计与原型展示。

## 技术栈

- Vue 3 + TypeScript
- Vite 6
- Ant Design Vue 4
- Vue Router 4

## 功能模块

| 模块 | 页面 |
|------|------|
| 驾驶舱 | 首页数据展示 |
| 人员管理 | 人员登记、人员预警、出勤记录、培训管理 |
| 任务管理 | 任务下发 |
| 安全巡检 | 视频巡查、安全履职、远程监督、安全晨会、巡检轨迹、应急报警 |
| 智能交互 | 远程语音、智能识别、培训考勤、培训资料管理 |
| 设备管理 | 设备登记、设备状态管理 |
| 系统管理 | 数据字典、菜单管理、角色管理、组织架构、审计日志 |

## 快速开始

```bash
npm install
npm run dev
```

## 项目结构

```
src/
├── components/PageTable.vue   # 通用表格页 UI（空数据）
├── config/menu.ts             # 菜单配置
├── layouts/MainLayout.vue     # 主布局
├── views/                     # 各功能页面
└── router/index.ts            # 路由
```
