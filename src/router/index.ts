import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: MainLayout,
      redirect: '/dashboard',
      children: [
        { path: 'dashboard', component: () => import('@/views/dashboard/index.vue') },

        { path: 'personnel/register', component: () => import('@/views/personnel/register.vue') },
        { path: 'personnel/warning', component: () => import('@/views/personnel/warning.vue') },
        { path: 'personnel/attendance', component: () => import('@/views/personnel/attendance.vue') },
        { path: 'personnel/training', component: () => import('@/views/personnel/training.vue') },

        { path: 'task/dispatch', component: () => import('@/views/task/dispatch.vue') },

        { path: 'safety/video-patrol', component: () => import('@/views/safety/video-patrol.vue') },
        { path: 'safety/duty', component: () => import('@/views/safety/duty.vue') },
        { path: 'safety/remote-supervision', component: () => import('@/views/safety/remote-supervision.vue') },
        { path: 'safety/morning-meeting', component: () => import('@/views/safety/morning-meeting.vue') },
        { path: 'safety/patrol-track', component: () => import('@/views/safety/patrol-track.vue') },
        { path: 'safety/emergency-alarm', component: () => import('@/views/safety/emergency-alarm.vue') },

        { path: 'interaction/voice', component: () => import('@/views/interaction/voice.vue') },
        { path: 'interaction/ai-recognition', component: () => import('@/views/interaction/ai-recognition.vue') },
        { path: 'interaction/training-attendance', component: () => import('@/views/interaction/training-attendance.vue') },
        { path: 'interaction/training-material', component: () => import('@/views/interaction/training-material.vue') },

        { path: 'device/register', component: () => import('@/views/device/register.vue') },
        { path: 'device/status', component: () => import('@/views/device/status.vue') },

        { path: 'system/dict', component: () => import('@/views/system/dict.vue') },
        { path: 'system/menu', component: () => import('@/views/system/menu.vue') },
        { path: 'system/role', component: () => import('@/views/system/role.vue') },
        { path: 'system/organization', component: () => import('@/views/system/organization.vue') },
        { path: 'system/audit-log', component: () => import('@/views/system/audit-log.vue') },
      ],
    },
  ],
})

export default router
