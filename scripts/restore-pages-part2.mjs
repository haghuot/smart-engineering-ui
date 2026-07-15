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

const S = {
  status: '\u72b6\u6001',
  pleaseInput: '\u8bf7\u8f93\u5165',
  normal: '\u6b63\u5e38',
  abnormal: '\u5f02\u5e38',
  pending: '\u5f85\u5904\u7406',
  processed: '\u5df2\u5904\u7406',
  createTime: '\u521b\u5efa\u65f6\u95f4',
  noData: '\u6682\u65e0\u6570\u636e',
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
  dept: '\u6240\u5c5e\u90e8\u95e8',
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
  teamA: 'A\u73ed\u7ec4',
  teamB: 'B\u73ed\u7ec4',
  teamC: 'C\u73ed\u7ec4',
  teamShort: '\u73ed\u7ec4',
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
  trainingName: '\u57f9\u8bad\u540d\u79f0',
  trainee: '\u5b66\u5458',
  department: '\u90e8\u95e8',
  checkIn: '\u7b7e\u5230\u65f6\u95f4',
  checkOut: '\u7b7e\u9000\u65f6\u95f4',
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
  total: '\u603b\u6570',
  type: '\u7c7b\u578b',
  offlineTime: '\u79bb\u7ebf\u65f6\u95f4',
  offlineDuration: '\u79bb\u7ebf\u65f6\u957f',
  auditLog: '\u5ba1\u8ba1\u65e5\u5fd7',
  operator: '\u64cd\u4f5c\u4eba',
  opModule: '\u64cd\u4f5c\u6a21\u5757',
  opContent: '\u64cd\u4f5c\u5185\u5bb9',
  opTime: '\u64cd\u4f5c\u65f6\u95f4',
  roleMgmt: '\u89d2\u8272\u7ba1\u7406',
  personnelReg: '\u4eba\u5458\u767b\u8bb0',
  taskDispatch: '\u4efb\u52a1\u4e0b\u53d1',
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

write('src/views/safety/video-patrol.vue', pageTable({
  title: S.videoPatrol, addText: S.startPatrol, modal: true, cfgKey: 'videoPatrol',
  imports: 'idColumn, statusColumn',
  columns: `  idColumn,
  { title: '${S.patrolArea}', dataIndex: 'patrolArea', key: 'patrolArea', width: 160 },
  { title: '${S.inspector}', dataIndex: 'inspector', key: 'inspector', width: 100 },
  { title: '${S.videoDuration}', dataIndex: 'videoDuration', key: 'videoDuration', width: 100 },
  { title: '${S.findings}', dataIndex: 'findings', key: 'findings', ellipsis: true },
  statusColumn,
  { title: '${S.patrolTime}', dataIndex: 'patrolTime', key: 'patrolTime', width: 170 },`,
  filters: `  { name: 'patrolArea', label: '${S.patrolArea}', placeholder: '${S.pleaseInput}' },
  { name: 'status', label: '${S.status}', type: 'select' as const, options: [
    { label: '${S.normal}', value: '${S.normal}' }, { label: '${S.abnormal}', value: '${S.abnormal}' },
  ]},`,
}))

write('src/views/safety/duty.vue', pageTable({
  title: S.safetyDuty, addText: S.uploadDuty, modal: true, cfgKey: 'safetyDuty',
  imports: 'idColumn, statusColumn',
  columns: `  idColumn,
  { title: '${S.dutyPerson}', dataIndex: 'dutyPerson', key: 'dutyPerson', width: 100 },
  { title: '${S.dutyType}', dataIndex: 'dutyType', key: 'dutyType', width: 140 },
  { title: '${S.dept}', dataIndex: 'department', key: 'department', width: 120 },
  { title: '${S.attachCount}', dataIndex: 'attachments', key: 'attachments', width: 80, align: 'center' as const },
  statusColumn,
  { title: '${S.submitTime}', dataIndex: 'submitTime', key: 'submitTime', width: 170 },`,
  filters: `  { name: 'dutyPerson', label: '${S.dutyPerson}', placeholder: '${S.pleaseInput}' },
  { name: 'status', label: '${S.status}', type: 'select' as const, options: [
    { label: '${S.normal}', value: '${S.normal}' }, { label: '${S.pending}', value: '${S.pending}' },
  ]},`,
}))

write('src/views/safety/remote-supervision.vue', `<template>
  <div>
    <h2 class="page-title">${S.remoteSuper}</h2>
    <p class="page-desc">${S.remoteDesc}</p>
    <a-row :gutter="[16, 16]">
      <a-col v-for="n in 4" :key="n" :xs="24" :sm="12" :lg="6">
        <a-card hoverable>
          <div class="video-placeholder">
            <VideoCameraOutlined class="video-icon" />
            <span class="video-tip">${S.liveArea}</span>
          </div>
          <a-card-meta
            :title="\`${S.camera}-\${String(n).padStart(2, '0')}\`"
            description="${S.locUser}"
          />
          <a-button type="primary" block style="margin-top: 12px">
            <PlayCircleOutlined /> ${S.startSuper}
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
`)

write('src/views/safety/morning-meeting.vue', pageTable({
  title: S.morningMeet, addText: S.createMeet, modal: true, cfgKey: 'morningMeeting',
  imports: 'idColumn, statusColumn',
  columns: `  idColumn,
  { title: '${S.meetTitle}', dataIndex: 'meetingTitle', key: 'meetingTitle', width: 180 },
  { title: '${S.host}', dataIndex: 'host', key: 'host', width: 100 },
  { title: '${S.participants}', dataIndex: 'participants', key: 'participants', width: 90, align: 'center' as const },
  { title: '${S.belongTeam}', dataIndex: 'department', key: 'department', width: 120 },
  { title: '${S.duration}', dataIndex: 'duration', key: 'duration', width: 80 },
  statusColumn,
  { title: '${S.meetTime}', dataIndex: 'meetingDate', key: 'meetingDate', width: 170 },`,
  filters: `  { name: 'department', label: '${S.teamShort}', type: 'select' as const, options: [
    { label: '${S.teamA}', value: '${S.teamA}' }, { label: '${S.teamB}', value: '${S.teamB}' }, { label: '${S.teamC}', value: '${S.teamC}' },
  ]},
  { name: 'status', label: '${S.status}', type: 'select' as const, options: [
    { label: '${S.normal}', value: '${S.normal}' }, { label: '${S.abnormal}', value: '${S.abnormal}' },
  ]},`,
}))

write('src/views/safety/patrol-track.vue', pageTable({
  title: S.patrolTrack, showAdd: false, imports: 'idColumn, statusColumn',
  columns: `  idColumn,
  { title: '${S.patrolPerson}', dataIndex: 'inspector', key: 'inspector', width: 100 },
  { title: '${S.patrolRoute}', dataIndex: 'patrolRoute', key: 'patrolRoute', width: 180 },
  { title: '${S.distance}', dataIndex: 'distance', key: 'distance', width: 80 },
  { title: '${S.costTime}', dataIndex: 'duration', key: 'duration', width: 80 },
  { title: '${S.checkPoint}', dataIndex: 'checkPoints', key: 'checkPoints', width: 80, align: 'center' as const },
  statusColumn,
  { title: '${S.patrolDate}', dataIndex: 'patrolDate', key: 'patrolDate', width: 120 },`,
  filters: `  { name: 'inspector', label: '${S.patrolPerson}', placeholder: '${S.pleaseInput}' },
  { name: 'status', label: '${S.status}', type: 'select' as const, options: [
    { label: '${S.normal}', value: '${S.normal}' }, { label: '${S.abnormal}', value: '${S.abnormal}' },
  ]},`,
}))

write('src/views/safety/emergency-alarm.vue', pageTable({
  title: S.emergencyAlarm, showAdd: false, imports: 'idColumn, statusColumn',
  columns: `  idColumn,
  { title: '${S.alarmType}', dataIndex: 'alarmType', key: 'alarmType', width: 120 },
  { title: '${S.alarmLevel}', dataIndex: 'alarmLevel', key: 'alarmLevel', width: 90 },
  { title: '${S.location}', dataIndex: 'location', key: 'location', width: 140 },
  { title: '${S.reporter}', dataIndex: 'reporter', key: 'reporter', width: 100 },
  { title: '${S.desc}', dataIndex: 'description', key: 'description', ellipsis: true },
  statusColumn,
  { title: '${S.alarmTime}', dataIndex: 'alarmTime', key: 'alarmTime', width: 170 },`,
  filters: `  { name: 'alarmType', label: '${S.alarmType}', type: 'select' as const, options: [
    { label: '${S.personHurt}', value: '${S.personHurt}' }, { label: '${S.deviceFault}', value: '${S.deviceFault}' }, { label: '${S.fireWarn}', value: '${S.fireWarn}' },
  ]},
  { name: 'status', label: '${S.status}', type: 'select' as const, options: [
    { label: '${S.pending}', value: '${S.pending}' }, { label: '${S.processed}', value: '${S.processed}' },
  ]},`,
}))

write('src/views/interaction/voice.vue', `<template>
  <div>
    <h2 class="page-title">${S.remoteVoice}</h2>
    <p class="page-desc">${S.voiceDesc}</p>
    <a-row :gutter="24">
      <a-col :xs="24" :lg="14">
        <a-card title="${S.voiceConsole}" style="min-height: 400px">
          <div class="voice-panel">
            <AudioOutlined class="voice-icon" />
            <p>${S.selectTerminal}</p>
            <a-button type="primary" size="large" disabled>
              <PhoneOutlined /> ${S.waitTerminal}
            </a-button>
          </div>
        </a-card>
      </a-col>
      <a-col :xs="24" :lg="10">
        <a-card title="${S.onlineList}">
          <a-empty description="${S.noOnline}" />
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
  border-radius: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #fff;
}
.voice-icon { font-size: 64px; margin-bottom: 16px; opacity: 0.8; }
</style>
`)

const aiTypes = [S.noHelmet, S.noVest, S.fireDetect, S.smoking, S.slope, S.illegalStack, S.nonWorkEnter, S.noBelt, S.areaInvade, S.illegalPark]

write('src/views/interaction/ai-recognition.vue', `<template>
  <div>
    <h2 class="page-title">${S.aiTitle}</h2>
    <p class="page-desc">${S.aiDesc}</p>
    <a-row :gutter="[12, 12]" style="margin-bottom: 24px">
      <a-col v-for="item in aiTypes" :key="item" :xs="12" :sm="8" :md="6" :lg="4" :xl="2">
        <a-card size="small" hoverable>
          <a-statistic :title="item" value="-" suffix="${S.times}" />
        </a-card>
      </a-col>
    </a-row>
    <PageTable :show-add="false" :columns="columns" :filter-fields="filters" />
  </div>
</template>

<script setup lang="ts">
import PageTable from '@/components/PageTable.vue'
import { idColumn, statusColumn } from '@/config/columns'

const aiTypes = ${JSON.stringify(aiTypes)}

const columns = [
  idColumn,
  { title: '${S.detectType}', dataIndex: 'detectType', key: 'detectType', width: 120 },
  { title: '${S.location}', dataIndex: 'location', key: 'location', width: 140 },
  { title: '${S.confidence}', dataIndex: 'confidence', key: 'confidence', width: 90 },
  { title: '${S.snapshot}', dataIndex: 'snapshot', key: 'snapshot', width: 80 },
  statusColumn,
  { title: '${S.detectTime}', dataIndex: 'detectTime', key: 'detectTime', width: 170 },
]

const filters = [
  { name: 'detectType', label: '${S.detectType}', type: 'select' as const, options: aiTypes.map((t) => ({ label: t, value: t })) },
  { name: 'status', label: '${S.status}', type: 'select' as const, options: [
    { label: '${S.pending}', value: '${S.pending}' }, { label: '${S.processed}', value: '${S.processed}' },
  ]},
]
</script>
`)

write('src/views/interaction/training-attendance.vue', pageTable({
  title: S.trainingAttend, showAdd: false, imports: 'idColumn, statusColumn',
  columns: `  idColumn,
  { title: '${S.trainingName}', dataIndex: 'trainingName', key: 'trainingName', width: 200 },
  { title: '${S.trainee}', dataIndex: 'trainee', key: 'trainee', width: 100 },
  { title: '${S.department}', dataIndex: 'department', key: 'department', width: 120 },
  { title: '${S.checkIn}', dataIndex: 'signInTime', key: 'signInTime', width: 170 },
  { title: '${S.checkOut}', dataIndex: 'signOutTime', key: 'signOutTime', width: 170 },
  statusColumn,`,
  filters: `  { name: 'trainingName', label: '${S.trainingName}', placeholder: '${S.pleaseInput}' },
  { name: 'status', label: '${S.status}', type: 'select' as const, options: [
    { label: '${S.normal}', value: '${S.normal}' }, { label: '${S.abnormal}', value: '${S.abnormal}' },
  ]},`,
}))

write('src/views/interaction/training-material.vue', pageTable({
  title: S.materialMgmt, addText: S.uploadMaterial, modal: true, cfgKey: 'trainingMaterial',
  imports: 'idColumn, statusColumn',
  columns: `  idColumn,
  { title: '${S.materialName}', dataIndex: 'materialName', key: 'materialName', width: 200 },
  { title: '${S.category}', dataIndex: 'category', key: 'category', width: 120 },
  { title: '${S.fileType}', dataIndex: 'fileType', key: 'fileType', width: 90 },
  { title: '${S.fileSize}', dataIndex: 'fileSize', key: 'fileSize', width: 90 },
  { title: '${S.uploader}', dataIndex: 'uploader', key: 'uploader', width: 100 },
  statusColumn,
  { title: '${S.uploadTime}', dataIndex: 'uploadTime', key: 'uploadTime', width: 170 },`,
  filters: `  { name: 'materialName', label: '${S.materialName}', placeholder: '${S.pleaseInput}' },
  { name: 'category', label: '${S.category}', type: 'select' as const, options: [
    { label: '${S.safetyTrain}', value: '${S.safetyTrain}' }, { label: '${S.operateSpec}', value: '${S.operateSpec}' }, { label: '${S.emergencyDrill}', value: '${S.emergencyDrill}' },
  ]},`,
}))

write('src/views/device/register.vue', pageTable({
  title: S.deviceReg, addText: S.addDevice, modal: true, cfgKey: 'deviceRegister',
  imports: 'idColumn, statusColumn',
  columns: `  idColumn,
  { title: '${S.deviceName}', dataIndex: 'deviceName', key: 'deviceName', width: 120 },
  { title: '${S.deviceCode}', dataIndex: 'deviceCode', key: 'deviceCode', width: 140 },
  { title: '${S.deviceType}', dataIndex: 'deviceType', key: 'deviceType', width: 120 },
  { title: '${S.bindUser}', dataIndex: 'bindUser', key: 'bindUser', width: 100 },
  { title: '${S.ipAddr}', dataIndex: 'ipAddress', key: 'ipAddress', width: 130 },
  statusColumn,
  { title: '${S.registerTime}', dataIndex: 'registerTime', key: 'registerTime', width: 170 },`,
  filters: `  { name: 'deviceName', label: '${S.deviceName}', placeholder: '${S.pleaseInput}' },
  { name: 'deviceType', label: '${S.deviceType}', type: 'select' as const, options: [
    { label: '${S.smartHelmet}', value: '${S.smartHelmet}' }, { label: '${S.monitorCam}', value: '${S.monitorCam}' },
  ]},
  { name: 'status', label: '${S.status}', type: 'select' as const, options: [
    { label: '${S.online}', value: '${S.online}' }, { label: '${S.offline}', value: '${S.offline}' },
  ]},`,
}))

write('src/views/device/status.vue', `<template>
  <div>
    <h2 class="page-title">${S.deviceStatus}</h2>
    <p class="page-desc">${S.deviceStatusDesc}</p>
    <a-row :gutter="[16, 16]" style="margin-bottom: 24px">
      <a-col :xs="24" :sm="8">
        <a-card>
          <div class="stat-center">
            <a-progress type="dashboard" :percent="0" :format="() => '-'" />
            <p class="stat-label">${S.overallOnline}</p>
          </div>
        </a-card>
      </a-col>
      <a-col :xs="24" :sm="8">
        <a-card>
          <div class="stat-center">
            <CheckCircleOutlined class="stat-icon success" />
            <p class="stat-value">-</p>
            <p class="stat-label">${S.onlineDevice}</p>
          </div>
        </a-card>
      </a-col>
      <a-col :xs="24" :sm="8">
        <a-card>
          <div class="stat-center">
            <CloseCircleOutlined class="stat-icon danger" />
            <p class="stat-value">-</p>
            <p class="stat-label">${S.offlineDevice}</p>
          </div>
        </a-card>
      </a-col>
    </a-row>
    <a-row :gutter="[16, 16]">
      <a-col :xs="24" :lg="12">
        <a-card title="${S.typeStatus}" size="small">
          <a-table :columns="typeColumns" :data-source="[]" size="small" :pagination="false">
            <template #emptyText><a-empty description="${S.noData}" /></template>
          </a-table>
        </a-card>
      </a-col>
      <a-col :xs="24" :lg="12">
        <a-card title="${S.recentOffline}" size="small">
          <a-table :columns="offlineColumns" :data-source="[]" size="small" :pagination="false">
            <template #emptyText><a-empty description="${S.noData}" /></template>
          </a-table>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons-vue'

const typeColumns = [
  { title: '${S.deviceType}', dataIndex: 'type' },
  { title: '${S.total}', dataIndex: 'total', width: 60, align: 'center' as const },
  { title: '${S.online}', dataIndex: 'online', width: 60, align: 'center' as const },
  { title: '${S.offline}', dataIndex: 'offline', width: 60, align: 'center' as const },
  { title: '${S.onlineRate}', dataIndex: 'rate', width: 120 },
]

const offlineColumns = [
  { title: '${S.deviceName}', dataIndex: 'deviceName', width: 120 },
  { title: '${S.type}', dataIndex: 'deviceType', width: 110 },
  { title: '${S.offlineTime}', dataIndex: 'offlineTime', width: 170 },
  { title: '${S.offlineDuration}', dataIndex: 'duration', width: 80 },
]
</script>

<style scoped>
.stat-center { text-align: center; padding: 20px 0; }
.stat-icon { font-size: 36px; }
.stat-icon.success { color: #52c41a; }
.stat-icon.danger { color: #ff4d4f; }
.stat-value { font-size: 28px; font-weight: 600; margin: 8px 0; }
.stat-label { color: #666; }
</style>
`)

write('src/views/system/audit-log.vue', pageTable({
  title: S.auditLog, showAdd: false, imports: 'idColumn',
  columns: `  idColumn,
  { title: '${S.operator}', dataIndex: 'operator', key: 'operator', width: 100 },
  { title: '${S.opModule}', dataIndex: 'module', key: 'module', width: 120 },
  { title: '${S.opContent}', dataIndex: 'action', key: 'action', width: 120 },
  { title: '${S.ipAddr}', dataIndex: 'ip', key: 'ip', width: 130 },
  { title: '${S.status}', dataIndex: 'status', key: 'status', width: 80 },
  { title: '${S.opTime}', dataIndex: 'operateTime', key: 'operateTime', width: 170 },`,
  filters: `  { name: 'operator', label: '${S.operator}', placeholder: '${S.pleaseInput}' },
  { name: 'module', label: '${S.opModule}', type: 'select' as const, options: [
    { label: '${S.roleMgmt}', value: '${S.roleMgmt}' }, { label: '${S.personnelReg}', value: '${S.personnelReg}' },
    { label: '${S.taskDispatch}', value: '${S.taskDispatch}' }, { label: '${S.systemMgmt}', value: '${S.systemMgmt}' },
  ]},`,
}))

write('src/views/system/organization.vue', `<template>
  <div>
    <h2 class="page-title">${S.orgTitle}</h2>
    <p class="page-desc">${S.orgDesc}</p>
    <a-row :gutter="24">
      <a-col :xs="24" :lg="10">
        <a-card title="${S.orgTree}">
          <template #extra>
            <a-button type="primary" size="small" @click="openAdd">
              <PlusOutlined /> ${S.add}
            </a-button>
          </template>
          <a-empty description="${S.noOrg}" style="min-height: 360px" />
        </a-card>
      </a-col>
      <a-col :xs="24" :lg="14">
        <a-card title="${S.orgDetail}">
          <template #extra>
            <a-button type="link" @click="openEdit"><EditOutlined /> ${S.edit}</a-button>
            <a-popconfirm title="${S.confirmDelOrg}">
              <a-button type="link" danger><DeleteOutlined /> ${S.delete}</a-button>
            </a-popconfirm>
          </template>
          <a-descriptions bordered :column="2" size="small">
            <a-descriptions-item label="${S.orgName}">-</a-descriptions-item>
            <a-descriptions-item label="${S.parentOrg}">-</a-descriptions-item>
            <a-descriptions-item label="${S.orgType}">-</a-descriptions-item>
            <a-descriptions-item label="${S.leader}">-</a-descriptions-item>
            <a-descriptions-item label="${S.staffCount}">-</a-descriptions-item>
            <a-descriptions-item label="${S.status}">-</a-descriptions-item>
            <a-descriptions-item label="${S.createTime}" :span="2">-</a-descriptions-item>
            <a-descriptions-item label="${S.remark}" :span="2">-</a-descriptions-item>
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
`)

write('src/views/system/dict.vue', pageTable({
  title: S.dict, addText: S.addDict, modal: true, cfgKey: 'systemDict',
  imports: 'idColumn, statusColumn, createTimeColumn, remarkColumn, statusFilter',
  filterExpr: '[statusFilter]',
  columns: `  idColumn,
  { title: '${S.dictName}', dataIndex: 'dictName', key: 'dictName', width: 140 },
  { title: '${S.dictCode}', dataIndex: 'dictCode', key: 'dictCode', width: 160 },
  { title: '${S.dictType}', dataIndex: 'dictType', key: 'dictType', width: 120 },
  statusColumn, remarkColumn, createTimeColumn,`,
}))

write('src/views/system/menu.vue', pageTable({
  title: S.menuMgmt, addText: S.addMenu, modal: true, cfgKey: 'systemMenu',
  imports: 'idColumn, statusColumn, createTimeColumn, statusFilter',
  filterExpr: '[statusFilter]',
  columns: `  idColumn,
  { title: '${S.menuName}', dataIndex: 'menuName', key: 'menuName', width: 140 },
  { title: '${S.menuCode}', dataIndex: 'menuCode', key: 'menuCode', width: 160 },
  { title: '${S.parentMenu}', dataIndex: 'parentMenu', key: 'parentMenu', width: 120 },
  { title: '${S.sort}', dataIndex: 'sort', key: 'sort', width: 70, align: 'center' as const },
  statusColumn, createTimeColumn,`,
}))

write('src/views/system/role.vue', pageTable({
  addText: S.addRole, modal: true, cfgKey: 'systemRole',
  imports: 'idColumn, statusColumn, createTimeColumn, remarkColumn, statusFilter',
  filterExpr: '[statusFilter]',
  columns: `  idColumn,
  { title: '${S.roleName}', dataIndex: 'roleName', key: 'roleName', width: 140 },
  { title: '${S.roleCode}', dataIndex: 'roleCode', key: 'roleCode', width: 140 },
  { title: '${S.sort}', dataIndex: 'sort', key: 'sort', width: 70, align: 'center' as const },
  statusColumn, remarkColumn, createTimeColumn,`,
}))

console.log('part2 done')
