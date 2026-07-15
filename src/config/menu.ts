export interface MenuItem {
  key: string
  label: string
  path?: string
  icon?: string
  children?: MenuItem[]
}

export const menuConfig: MenuItem[] = [
  { key: 'dashboard', label: '驾驶舱', path: '/dashboard', icon: 'DashboardOutlined' },
  {
    key: 'personnel',
    label: '人员管理',
    icon: 'TeamOutlined',
    children: [
      { key: 'personnel-register', label: '人员登记', path: '/personnel/register' },
      { key: 'personnel-warning', label: '人员预警', path: '/personnel/warning' },
      { key: 'personnel-attendance', label: '出勤记录', path: '/personnel/attendance' },
      { key: 'personnel-training', label: '培训管理', path: '/personnel/training' },
    ],
  },
  {
    key: 'task',
    label: '任务管理',
    icon: 'ScheduleOutlined',
    children: [{ key: 'task-dispatch', label: '任务下发', path: '/task/dispatch' }],
  },
  {
    key: 'safety',
    label: '安全巡检',
    icon: 'SafetyCertificateOutlined',
    children: [
      { key: 'safety-video', label: '视频巡查', path: '/safety/video-patrol' },
      { key: 'safety-duty', label: '安全履职', path: '/safety/duty' },
      { key: 'safety-remote', label: '远程监督', path: '/safety/remote-supervision' },
      { key: 'safety-morning', label: '安全晨会', path: '/safety/morning-meeting' },
      { key: 'safety-track', label: '巡检轨迹', path: '/safety/patrol-track' },
      { key: 'safety-alarm', label: '应急报警', path: '/safety/emergency-alarm' },
    ],
  },
  {
    key: 'interaction',
    label: '智能交互',
    icon: 'RobotOutlined',
    children: [
      { key: 'interaction-voice', label: '远程语音', path: '/interaction/voice' },
      { key: 'interaction-ai', label: '智能识别', path: '/interaction/ai-recognition' },
      { key: 'interaction-training-attendance', label: '培训考勤', path: '/interaction/training-attendance' },
      { key: 'interaction-training-material', label: '培训资料管理', path: '/interaction/training-material' },
    ],
  },
  {
    key: 'device',
    label: '设备管理',
    icon: 'DesktopOutlined',
    children: [
      { key: 'device-register', label: '设备登记', path: '/device/register' },
      { key: 'device-status', label: '设备状态管理', path: '/device/status' },
    ],
  },
  {
    key: 'system',
    label: '系统管理',
    icon: 'SettingOutlined',
    children: [
      { key: 'system-dict', label: '数据字典', path: '/system/dict' },
      { key: 'system-menu', label: '菜单管理', path: '/system/menu' },
      { key: 'system-role', label: '角色管理', path: '/system/role' },
      { key: 'system-org', label: '组织架构', path: '/system/organization' },
      { key: 'system-audit', label: '审计日志', path: '/system/audit-log' },
    ],
  },
]

export function findBreadcrumb(pathname: string): string[] {
  for (const item of menuConfig) {
    if (item.path === pathname) return [item.label]
    if (item.children) {
      for (const child of item.children) {
        if (child.path === pathname) return [item.label, child.label]
      }
    }
  }
  return []
}

export function findMenuKey(pathname: string): string {
  for (const item of menuConfig) {
    if (item.path === pathname) return item.key
    if (item.children) {
      for (const child of item.children) {
        if (child.path === pathname) return child.key
      }
    }
  }
  return 'dashboard'
}

export function findOpenKeys(pathname: string): string[] {
  for (const item of menuConfig) {
    if (item.children) {
      for (const child of item.children) {
        if (child.path === pathname) return [item.key]
      }
    }
  }
  return []
}

export function findPathByKey(key: string): string | undefined {
  for (const item of menuConfig) {
    if (item.key === key && item.path) return item.path
    if (item.children) {
      for (const child of item.children) {
        if (child.key === key && child.path) return child.path
      }
    }
  }
  return undefined
}
