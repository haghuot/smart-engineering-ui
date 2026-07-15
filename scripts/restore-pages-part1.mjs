import fs from 'fs'
import path from 'path'

const root = process.cwd()

function write(rel, content) {
  const full = path.join(root, rel)
  fs.mkdirSync(path.dirname(full), { recursive: true })
  fs.writeFileSync(full, content, 'utf8')
  const bad = content.includes('\uFFFD') || /title="\?{2,}/.test(content)
  console.log((bad ? 'BAD ' : 'OK  ') + rel)
}

// Chinese strings via unicode escapes only
const S = {
  dashboardTitle: '\u9a7e\u9a76\u8231 \u00b7 \u9996\u9875\u6570\u636e\u5c55\u793a',
  onlineStaff: '\u5728\u5c97\u4eba\u5458',
  people: '\u4eba',
  todayAttend: '\u4eca\u65e5\u51fa\u52e4\u7387',
  pendingWarn: '\u5f85\u5904\u7406\u9884\u8b66',
  strip: '\u6761',
  deviceOnlineRate: '\u8bbe\u5907\u5728\u7ebf\u7387',
  recentWarn: '\u8fd1\u671f\u9884\u8b66\u8bb0\u5f55',
  noData: '\u6682\u65e0\u6570\u636e',
  taskOverview: '\u4efb\u52a1\u5b8c\u6210\u6982\u51b5',
  warnType: '\u9884\u8b66\u7c7b\u578b',
  locObj: '\u4f4d\u7f6e/\u5bf9\u8c61',
  time: '\u65f6\u95f4',
  status: '\u72b6\u6001',
  taskType: '\u4efb\u52a1\u7c7b\u578b',
  total: '\u603b\u6570',
  done: '\u5df2\u5b8c\u6210',
  rate: '\u5b8c\u6210\u7387',
  personnelReg: '\u4eba\u5458\u767b\u8bb0',
  addPerson: '\u6dfb\u52a0\u4eba\u5458',
  name: '\u59d3\u540d',
  idCard: '\u8eab\u4efd\u8bc1\u53f7',
  phone: '\u8054\u7cfb\u7535\u8bdd',
  dept: '\u6240\u5c5e\u90e8\u95e8',
  team: '\u6240\u5c5e\u73ed\u7ec4',
  position: '\u5c97\u4f4d',
  entryDate: '\u5165\u804c\u65e5\u671f',
  inputName: '\u8bf7\u8f93\u5165\u59d3\u540d',
  department: '\u90e8\u95e8',
  engDept: '\u5de5\u7a0b\u90e8',
  superDept: '\u76d1\u7406\u90e8',
  personnelWarn: '\u4eba\u5458\u9884\u8b66',
  warnTarget: '\u9884\u8b66\u5bf9\u8c61',
  warnDesc: '\u9884\u8b66\u63cf\u8ff0',
  createTime: '\u521b\u5efa\u65f6\u95f4',
  regWarn: '\u4eba\u5458\u767b\u8bb0\u9884\u8b66',
  absentWarn: '\u672a\u51fa\u52e4\u9884\u8b66',
  ageWarn: '\u8d85\u9f84\u9884\u8b66',
  pending: '\u5f85\u5904\u7406',
  processed: '\u5df2\u5904\u7406',
  attendance: '\u51fa\u52e4\u8bb0\u5f55',
  detail: '\u8003\u52e4\u660e\u7ec6',
  daily: '\u65e5\u8003\u52e4',
  monthly: '\u6708\u8003\u52e4',
  orgStat: '\u7ec4\u7ec7\u67b6\u6784\u7edf\u8ba1',
  teamShort: '\u73ed\u7ec4',
  checkIn: '\u7b7e\u5230\u65f6\u95f4',
  checkOut: '\u7b7e\u9000\u65f6\u95f4',
  workHours: '\u5de5\u65f6',
  attendMethod: '\u8003\u52e4\u65b9\u5f0f',
  normal: '\u6b63\u5e38',
  abnormal: '\u5f02\u5e38',
  trainingMgmt: '\u57f9\u8bad\u7ba1\u7406',
  createTraining: '\u521b\u5efa\u57f9\u8bad',
  trainingName: '\u57f9\u8bad\u540d\u79f0',
  trainer: '\u57f9\u8bad\u8bb2\u5e08',
  shouldAttend: '\u5e94\u5230\u4eba\u6570',
  signedCount: '\u7b7e\u5230\u4eba\u6570',
  videoArchive: '\u89c6\u9891\u7559\u6863',
  trainingDate: '\u57f9\u8bad\u65e5\u671f',
  pleaseInput: '\u8bf7\u8f93\u5165',
  ongoing: '\u8fdb\u884c\u4e2d',
  finished: '\u5df2\u5b8c\u6210',
  taskDispatch: '\u4efb\u52a1\u4e0b\u53d1',
  sendTask: '\u4e0b\u53d1\u4efb\u52a1',
  taskName: '\u4efb\u52a1\u540d\u79f0',
  assignee: '\u6267\u884c\u4eba',
  deptTeam: '\u90e8\u95e8/\u73ed\u7ec4',
  priority: '\u4f18\u5148\u7ea7',
  deadline: '\u622a\u6b62\u65f6\u95f4',
  dailyTask: '\u65e5\u5e38\u4efb\u52a1',
  emergencyTask: '\u5e94\u6025\u4efb\u52a1',
  todoExec: '\u5f85\u6267\u884c',
  videoPatrol: '\u89c6\u9891\u5de1\u67e5',
  startPatrol: '\u5f00\u59cb\u5de1\u67e5',
  patrolArea: '\u5de1\u67e5\u533a\u57df',
  inspector: '\u5de1\u67e5\u4eba',
  videoDuration: '\u89c6\u9891\u65f6\u957f',
  findings: '\u5de1\u67e5\u53d1\u73b0',
  patrolTime: '\u5de1\u67e5\u65f6\u95f4',
  safetyDuty: '\u5b89\u5168\u5c65\u804c',
  uploadDuty: '\u4e0a\u4f20\u5c65\u804c\u8bb0\u5f55',
  dutyPerson: '\u5c65\u804c\u4eba',
  dutyType: '\u5c65\u804c\u7c7b\u578b',
  attachCount: '\u9644\u4ef6\u6570',
  submitTime: '\u63d0\u4ea4\u65f6\u95f4',
  remoteSuper: '\u8fdc\u7a0b\u76d1\u7763',
  remoteDesc: '\u63a7\u5236 APP \u7aef\u6444\u50cf\u5934\u5b9e\u65f6\u56de\u4f20\u6570\u636e\u6d41\uff0c\u8fdb\u884c\u8fdc\u7a0b\u89c6\u9891\u76d1\u63a7',
  liveArea: '\u5b9e\u65f6\u753b\u9762\u533a\u57df',
  camera: '\u6444\u50cf\u5934',
  locUser: '\u4f4d\u7f6e\uff1a- \u00b7 \u4f7f\u7528\u4eba\uff1a-',
  startSuper: '\u5f00\u59cb\u76d1\u7763',
  morningMeet: '\u5b89\u5168\u6668\u4f1a',
  createMeet: '\u521b\u5efa\u6668\u4f1a',
  meetTitle: '\u4f1a\u8bae\u4e3b\u9898',
  host: '\u4e3b\u6301\u4eba',
  participants: '\u53c2\u4f1a\u4eba\u6570',
  belongTeam: '\u6240\u5c5e\u73ed\u7ec4',
  duration: '\u65f6\u957f',
  meetTime: '\u4f1a\u8bae\u65f6\u95f4',
  patrolTrack: '\u5de1\u68c0\u8f68\u8ff9',
  patrolPerson: '\u5de1\u68c0\u4eba',
  patrolRoute: '\u5de1\u68c0\u8def\u7ebf',
  distance: '\u91cc\u7a0b',
  costTime: '\u8017\u65f6',
  checkPoint: '\u68c0\u67e5\u70b9',
  patrolDate: '\u5de1\u68c0\u65e5\u671f',
  emergencyAlarm: '\u5e94\u6025\u62a5\u8b66',
  alarmType: '\u62a5\u8b66\u7c7b\u578b',
  alarmLevel: '\u62a5\u8b66\u7ea7\u522b',
  location: '\u4f4d\u7f6e',
  reporter: '\u4e0a\u62a5\u4eba',
  desc: '\u63cf\u8ff0',
  alarmTime: '\u62a5\u8b66\u65f6\u95f4',
  personHurt: '\u4eba\u5458\u53d7\u4f24',
  deviceFault: '\u8bbe\u5907\u6545\u969c',
  fireWarn: '\u706b\u707e\u9884\u8b66',
  remoteVoice: '\u8fdc\u7a0b\u8bed\u97f3',
  voiceDesc: '\u901a\u8fc7\u5728\u7ebf\u5e73\u53f0\u5b9e\u65f6\u5bf9\u8bb2\u667a\u80fd\u7ec8\u7aef',
  voiceConsole: '\u5bf9\u8bb2\u63a7\u5236\u53f0',
  selectTerminal: '\u9009\u62e9\u5728\u7ebf\u7ec8\u7aef\u53d1\u8d77\u8bed\u97f3\u5bf9\u8bb2',
  waitTerminal: '\u7b49\u5f85\u9009\u62e9\u7ec8\u7aef',
  onlineList: '\u5728\u7ebf\u7ec8\u7aef\u5217\u8868',
  noOnline: '\u6682\u65e0\u5728\u7ebf\u7ec8\u7aef',
  aiTitle: '\u667a\u80fd\u8bc6\u522b',
  aiDesc: '\u7cbe\u51c6\u8bc6\u522b\u672a\u6234\u5b89\u5168\u5e3d\u3001\u672a\u7a7f\u53cd\u5149\u8863\u3001\u660e\u706b\u3001\u5438\u70df\u3001\u8fb9\u5761\u98ce\u9669\u3001\u8fdd\u89c4\u5806\u653e\u3001\u975e\u4f5c\u4e1a\u8fdb\u5165\u7b49 10 \u7c7b\u4ee5\u4e0a\u5178\u578b\u5b89\u5168\u9690\u60a3',
  times: '\u6b21',
  detectType: '\u8bc6\u522b\u7c7b\u578b',
  confidence: '\u7f6e\u4fe1\u5ea6',
  snapshot: '\u622a\u56fe',
  detectTime: '\u8bc6\u522b\u65f6\u95f4',
  noHelmet: '\u672a\u6234\u5b89\u5168\u5e3d',
  noVest: '\u672a\u7a7f\u53cd\u5149\u8863',
  fireDetect: '\u660e\u706b\u68c0\u6d4b',
  smoking: '\u5438\u70df\u884c\u4e3a',
  slope: '\u8fb9\u5761\u98ce\u9669',
  illegalStack: '\u8fdd\u89c4\u5806\u653e',
  nonWorkEnter: '\u975e\u4f5c\u4e1a\u8fdb\u5165',
  noBelt: '\u672a\u7cfb\u5b89\u5168\u5e26',
  areaInvade: '\u533a\u57df\u5165\u4fb5',
  illegalPark: '\u8f66\u8f86\u8fdd\u505c',
  trainingAttend: '\u57f9\u8bad\u8003\u52e4',
  trainee: '\u5b66\u5458',
  materialMgmt: '\u57f9\u8bad\u8d44\u6599\u7ba1\u7406',
  uploadMaterial: '\u4e0a\u4f20\u8d44\u6599',
  materialName: '\u8d44\u6599\u540d\u79f0',
  category: '\u5206\u7c7b',
  fileType: '\u6587\u4ef6\u7c7b\u578b',
  fileSize: '\u6587\u4ef6\u5927\u5c0f',
  uploader: '\u4e0a\u4f20\u4eba',
  uploadTime: '\u4e0a\u4f20\u65f6\u95f4',
  safetyTrain: '\u5b89\u5168\u57f9\u8bad',
  operateSpec: '\u64cd\u4f5c\u89c4\u8303',
  emergencyDrill: '\u5e94\u6025\u6f14\u7ec3',
  deviceReg: '\u8bbe\u5907\u767b\u8bb0',
  addDevice: '\u6dfb\u52a0\u8bbe\u5907',
  deviceName: '\u8bbe\u5907\u540d\u79f0',
  deviceCode: '\u8bbe\u5907\u7f16\u7801',
  deviceType: '\u8bbe\u5907\u7c7b\u578b',
  bindUser: '\u7ed1\u5b9a\u7528\u6237',
  ipAddr: 'IP\u5730\u5740',
  registerTime: '\u6ce8\u518c\u65f6\u95f4',
  smartHelmet: '\u667a\u80fd\u5b89\u5168\u5e3d',
  monitorCam: '\u76d1\u63a7\u6444\u50cf\u5934',
  online: '\u5728\u7ebf',
  offline: '\u79bb\u7ebf',
  deviceStatus: '\u8bbe\u5907\u72b6\u6001\u7ba1\u7406',
  deviceStatusDesc: '\u76d1\u63a7\u8bbe\u5907\u5728\u7ebf\u72b6\u6001',
  overallOnline: '\u603b\u4f53\u5728\u7ebf\u7387',
  onlineDevice: '\u5728\u7ebf\u8bbe\u5907',
  offlineDevice: '\u79bb\u7ebf\u8bbe\u5907',
  typeStatus: '\u5404\u7c7b\u578b\u8bbe\u5907\u72b6\u6001',
  recentOffline: '\u6700\u8fd1\u79bb\u7ebf\u8bbe\u5907',
  onlineRate: '\u5728\u7ebf\u7387',
  type: '\u7c7b\u578b',
  offlineTime: '\u79bb\u7ebf\u65f6\u95f4',
  offlineDuration: '\u79bb\u7ebf\u65f6\u957f',
  auditLog: '\u5ba1\u8ba1\u65e5\u5fd7',
  operator: '\u64cd\u4f5c\u4eba',
  opModule: '\u64cd\u4f5c\u6a21\u5757',
  opContent: '\u64cd\u4f5c\u5185\u5bb9',
  opTime: '\u64cd\u4f5c\u65f6\u95f4',
  roleMgmt: '\u89d2\u8272\u7ba1\u7406',
  systemMgmt: '\u7cfb\u7edf\u7ba1\u7406',
  orgTitle: '\u7ec4\u7ec7\u67b6\u6784',
  orgDesc: '\u4eba\u5458\u7ec4\u7ec7\u67b6\u6784\u7ba1\u7406\u3001\u73ed\u7ec4\u7ba1\u7406\u7b49',
  orgTree: '\u7ec4\u7ec7\u67b6\u6784\u6811',
  add: '\u6dfb\u52a0',
  noOrg: '\u6682\u65e0\u7ec4\u7ec7\u6570\u636e',
  orgDetail: '\u7ec4\u7ec7\u8be6\u60c5',
  edit: '\u7f16\u8f91',
  delete: '\u5220\u9664',
  confirmDelOrg: '\u786e\u5b9a\u5220\u9664\u8be5\u7ec4\u7ec7\u5417\uff1f',
  orgName: '\u7ec4\u7ec7\u540d\u79f0',
  parentOrg: '\u4e0a\u7ea7\u7ec4\u7ec7',
  orgType: '\u7ec4\u7ec7\u7c7b\u578b',
  leader: '\u8d1f\u8d23\u4eba',
  staffCount: '\u4eba\u5458\u6570\u91cf',
  remark: '\u5907\u6ce8',
  dict: '\u6570\u636e\u5b57\u5178',
  addDict: '\u6dfb\u52a0\u5b57\u5178',
  dictName: '\u5b57\u5178\u540d\u79f0',
  dictCode: '\u5b57\u5178\u7f16\u7801',
  dictType: '\u5b57\u5178\u7c7b\u578b',
  menuMgmt: '\u83dc\u5355\u7ba1\u7406',
  addMenu: '\u6dfb\u52a0\u83dc\u5355',
  menuName: '\u83dc\u5355\u540d\u79f0',
  menuCode: '\u83dc\u5355\u7f16\u7801',
  parentMenu: '\u4e0a\u7ea7\u83dc\u5355',
  sort: '\u6392\u5e8f',
  addRole: '\u6dfb\u52a0\u89d2\u8272',
  roleName: '\u89d2\u8272\u540d\u79f0',
  roleCode: '\u89d2\u8272\u7f16\u7801',
}

write('src/views/dashboard/index.vue', `<template>
  <div>
    <h2 class="page-title">${S.dashboardTitle}</h2>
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
        <a-card title="${S.recentWarn}" size="small">
          <a-table :columns="alarmColumns" :data-source="[]" size="small" :pagination="false">
            <template #emptyText><a-empty description="${S.noData}" /></template>
          </a-table>
        </a-card>
      </a-col>
      <a-col :xs="24" :lg="10">
        <a-card title="${S.taskOverview}" size="small">
          <a-table :columns="taskColumns" :data-source="[]" size="small" :pagination="false">
            <template #emptyText><a-empty description="${S.noData}" /></template>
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
  { title: '${S.onlineStaff}', value: '-', suffix: '${S.people}', icon: TeamOutlined, color: '#1677ff' },
  { title: '${S.todayAttend}', value: '-', suffix: '%', icon: SafetyCertificateOutlined, color: '#52c41a' },
  { title: '${S.pendingWarn}', value: '-', suffix: '${S.strip}', icon: AlertOutlined, color: '#faad14' },
  { title: '${S.deviceOnlineRate}', value: '-', suffix: '%', icon: DesktopOutlined, color: '#722ed1' },
]

const alarmColumns = [
  { title: '${S.warnType}', dataIndex: 'type', width: 120 },
  { title: '${S.locObj}', dataIndex: 'location' },
  { title: '${S.time}', dataIndex: 'time', width: 170 },
  { title: '${S.status}', dataIndex: 'status', width: 80 },
]

const taskColumns = [
  { title: '${S.taskType}', dataIndex: 'name' },
  { title: '${S.total}', dataIndex: 'total', width: 60, align: 'center' as const },
  { title: '${S.done}', dataIndex: 'completed', width: 70, align: 'center' as const },
  { title: '${S.rate}', dataIndex: 'rate', width: 80, align: 'center' as const },
]
</script>

<style scoped>
:deep(.ant-card-body) { position: relative; }
.stat-icon { position: absolute; top: 24px; right: 24px; font-size: 32px; opacity: 0.8; }
</style>
`)

function pageTable(opts) {
  const lines = [`<template>`, `  <PageTable`]
  if (opts.title) lines.push(`    title="${opts.title}"`)
  if (opts.addText) lines.push(`    add-button-text="${opts.addText}"`)
  if (opts.showAdd === false) lines.push(`    :show-add="false"`)
  lines.push(`    :columns="columns"`)
  lines.push(`    :filter-fields="${opts.filterExpr || 'filters'}"`)
  if (opts.modal) {
    lines.push(`    :modal-title="cfg.addTitle"`)
    lines.push(`    :edit-modal-title="cfg.editTitle"`)
    lines.push(`    :form-fields="cfg.fields"`)
    if (opts.width) lines.push(`    :modal-width="cfg.width"`)
  }
  lines.push(`  />`, `</template>`, ``, `<script setup lang="ts">`)
  lines.push(`import PageTable from '@/components/PageTable.vue'`)
  lines.push(`import { ${opts.imports} } from '@/config/columns'`)
  if (opts.modal) {
    lines.push(`import { formConfigs } from '@/config/formConfigs'`)
    lines.push(``)
    lines.push(`const cfg = formConfigs.${opts.cfgKey}`)
  }
  lines.push(``)
  lines.push(`const columns = [`)
  lines.push(opts.columns)
  lines.push(`]`)
  if (!opts.filterExpr) {
    lines.push(``)
    lines.push(`const filters = [`)
    lines.push(opts.filters)
    lines.push(`]`)
  }
  lines.push(`</script>`, ``)
  return lines.join('\n')
}

write('src/views/personnel/register.vue', pageTable({
  title: S.personnelReg,
  addText: S.addPerson,
  modal: true,
  cfgKey: 'personnelRegister',
  imports: 'idColumn, statusColumn, statusFilter',
  columns: `  idColumn,
  { title: '${S.name}', dataIndex: 'name', key: 'name', width: 100 },
  { title: '${S.idCard}', dataIndex: 'idCard', key: 'idCard', width: 180 },
  { title: '${S.phone}', dataIndex: 'phone', key: 'phone', width: 130 },
  { title: '${S.dept}', dataIndex: 'department', key: 'department', width: 120 },
  { title: '${S.team}', dataIndex: 'team', key: 'team', width: 100 },
  { title: '${S.position}', dataIndex: 'position', key: 'position', width: 120 },
  statusColumn,
  { title: '${S.entryDate}', dataIndex: 'entryDate', key: 'entryDate', width: 120 },`,
  filters: `  { name: 'name', label: '${S.name}', placeholder: '${S.inputName}' },
  {
    name: 'department',
    label: '${S.department}',
    type: 'select' as const,
    options: [
      { label: '${S.engDept}', value: '${S.engDept}' },
      { label: '${S.superDept}', value: '${S.superDept}' },
    ],
  },
  statusFilter,`,
}))

write('src/views/personnel/warning.vue', pageTable({
  title: S.personnelWarn,
  showAdd: false,
  imports: 'idColumn, statusColumn',
  columns: `  idColumn,
  { title: '${S.warnType}', dataIndex: 'warningType', key: 'warningType', width: 130 },
  { title: '${S.warnTarget}', dataIndex: 'targetName', key: 'targetName', width: 100 },
  { title: '${S.dept}', dataIndex: 'department', key: 'department', width: 120 },
  { title: '${S.warnDesc}', dataIndex: 'description', key: 'description', ellipsis: true },
  statusColumn,
  { title: '${S.createTime}', dataIndex: 'createTime', key: 'createTime', width: 170 },`,
  filters: `  {
    name: 'warningType',
    label: '${S.warnType}',
    type: 'select' as const,
    options: [
      { label: '${S.regWarn}', value: '${S.regWarn}' },
      { label: '${S.absentWarn}', value: '${S.absentWarn}' },
      { label: '${S.ageWarn}', value: '${S.ageWarn}' },
    ],
  },
  {
    name: 'status',
    label: '${S.status}',
    type: 'select' as const,
    options: [
      { label: '${S.pending}', value: '${S.pending}' },
      { label: '${S.processed}', value: '${S.processed}' },
    ],
  },`,
}))

write('src/views/personnel/attendance.vue', `<template>
  <div>
    <h2 class="page-title">${S.attendance}</h2>
    <a-tabs>
      <a-tab-pane key="detail" tab="${S.detail}">
        <PageTable :columns="columns" :filter-fields="filters" :show-add="false" />
      </a-tab-pane>
      <a-tab-pane key="daily" tab="${S.daily}">
        <PageTable :columns="columns" :filter-fields="filters" :show-add="false" />
      </a-tab-pane>
      <a-tab-pane key="monthly" tab="${S.monthly}">
        <PageTable :columns="columns" :filter-fields="filters" :show-add="false" />
      </a-tab-pane>
      <a-tab-pane key="org" tab="${S.orgStat}">
        <PageTable :columns="columns" :filter-fields="filters" :show-add="false" />
      </a-tab-pane>
    </a-tabs>
  </div>
</template>

<script setup lang="ts">
import PageTable from '@/components/PageTable.vue'
import { idColumn, statusColumn } from '@/config/columns'

const columns = [
  idColumn,
  { title: '${S.name}', dataIndex: 'name', key: 'name', width: 100 },
  { title: '${S.department}', dataIndex: 'department', key: 'department', width: 120 },
  { title: '${S.teamShort}', dataIndex: 'team', key: 'team', width: 100 },
  { title: '${S.checkIn}', dataIndex: 'checkInTime', key: 'checkInTime', width: 170 },
  { title: '${S.checkOut}', dataIndex: 'checkOutTime', key: 'checkOutTime', width: 170 },
  { title: '${S.workHours}', dataIndex: 'duration', key: 'duration', width: 80 },
  { title: '${S.attendMethod}', dataIndex: 'method', key: 'method', width: 100 },
  statusColumn,
]

const filters = [
  { name: 'name', label: '${S.name}', placeholder: '${S.inputName}' },
  {
    name: 'department',
    label: '${S.department}',
    type: 'select' as const,
    options: [
      { label: '${S.engDept}', value: '${S.engDept}' },
      { label: '${S.superDept}', value: '${S.superDept}' },
    ],
  },
  {
    name: 'status',
    label: '${S.status}',
    type: 'select' as const,
    options: [
      { label: '${S.normal}', value: '${S.normal}' },
      { label: '${S.abnormal}', value: '${S.abnormal}' },
    ],
  },
]
</script>
`)

write('src/views/personnel/training.vue', pageTable({
  title: S.trainingMgmt,
  addText: S.createTraining,
  modal: true,
  cfgKey: 'personnelTraining',
  imports: 'idColumn, statusColumn',
  columns: `  idColumn,
  { title: '${S.trainingName}', dataIndex: 'trainingName', key: 'trainingName', width: 200 },
  { title: '${S.trainer}', dataIndex: 'trainer', key: 'trainer', width: 140 },
  { title: '${S.shouldAttend}', dataIndex: 'participants', key: 'participants', width: 90, align: 'center' as const },
  { title: '${S.signedCount}', dataIndex: 'signedCount', key: 'signedCount', width: 90, align: 'center' as const },
  { title: '${S.videoArchive}', dataIndex: 'hasVideo', key: 'hasVideo', width: 90, align: 'center' as const },
  { title: '${S.trainingDate}', dataIndex: 'trainingDate', key: 'trainingDate', width: 120 },
  statusColumn,`,
  filters: `  { name: 'trainingName', label: '${S.trainingName}', placeholder: '${S.pleaseInput}' },
  {
    name: 'status',
    label: '${S.status}',
    type: 'select' as const,
    options: [
      { label: '${S.ongoing}', value: '${S.ongoing}' },
      { label: '${S.finished}', value: '${S.finished}' },
    ],
  },`,
}))

write('src/views/task/dispatch.vue', pageTable({
  title: S.taskDispatch,
  addText: S.sendTask,
  modal: true,
  width: true,
  cfgKey: 'taskDispatch',
  imports: 'idColumn, statusColumn',
  columns: `  idColumn,
  { title: '${S.taskName}', dataIndex: 'taskName', key: 'taskName', width: 200 },
  { title: '${S.taskType}', dataIndex: 'taskType', key: 'taskType', width: 100 },
  { title: '${S.assignee}', dataIndex: 'assignee', key: 'assignee', width: 120 },
  { title: '${S.deptTeam}', dataIndex: 'department', key: 'department', width: 120 },
  { title: '${S.priority}', dataIndex: 'priority', key: 'priority', width: 80 },
  statusColumn,
  { title: '${S.createTime}', dataIndex: 'createTime', key: 'createTime', width: 170 },
  { title: '${S.deadline}', dataIndex: 'deadline', key: 'deadline', width: 170 },`,
  filters: `  { name: 'taskName', label: '${S.taskName}', placeholder: '${S.pleaseInput}' },
  {
    name: 'taskType',
    label: '${S.taskType}',
    type: 'select' as const,
    options: [
      { label: '${S.dailyTask}', value: '${S.dailyTask}' },
      { label: '${S.emergencyTask}', value: '${S.emergencyTask}' },
    ],
  },
  {
    name: 'status',
    label: '${S.status}',
    type: 'select' as const,
    options: [
      { label: '${S.todoExec}', value: '${S.todoExec}' },
      { label: '${S.ongoing}', value: '${S.ongoing}' },
      { label: '${S.finished}', value: '${S.finished}' },
    ],
  },`,
}))

console.log('part1 done')
