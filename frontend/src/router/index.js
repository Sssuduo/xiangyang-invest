import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomePage.vue')
  },
  {
    path: '/intro',
    name: 'Carousel',
    component: () => import('@/views/CarouselView.vue')
  },
  {
    path: '/toolbox',
    name: 'Toolbox',
    component: () => import('@/views/ToolboxView.vue')
  },
  {
    path: '/national',
    name: 'NationalAgriZone',
    component: () => import('@/views/NationalAgriZone.vue')
  },
  {
    path: '/promo-video',
    name: 'PromoVideo',
    component: () => import('@/views/PromoVideoView.vue')
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('@/views/ContactView.vue')
  },
  {
    path: '/admin/login',
    name: 'AdminLogin',
    component: () => import('@/views/admin/LoginView.vue')
  },
  {
    path: '/admin',
    name: 'AdminDashboard',
    component: () => import('@/views/admin/DashboardView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/pages',
    name: 'AdminPages',
    component: () => import('@/views/admin/PagesList.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/pages/new',
    name: 'AdminPageCreate',
    component: () => import('@/views/admin/PageEdit.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/pages/:id/edit',
    name: 'AdminPageEdit',
    component: () => import('@/views/admin/PageEdit.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/provinces',
    name: 'AdminProvinces',
    component: () => import('@/views/admin/ProvincesList.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/provinces/:id/edit',
    name: 'AdminProvinceEdit',
    component: () => import('@/views/admin/ProvinceEdit.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/models',
    name: 'AdminModels',
    component: () => import('@/views/admin/ModelsList.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/models/new',
    name: 'AdminModelCreate',
    component: () => import('@/views/admin/ModelEdit.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/models/:id/edit',
    name: 'AdminModelEdit',
    component: () => import('@/views/admin/ModelEdit.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/prompts',
    name: 'AdminPrompts',
    component: () => import('@/views/admin/PromptsList.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/prompts/new',
    name: 'AdminPromptCreate',
    component: () => import('@/views/admin/PromptEdit.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/prompts/:id/edit',
    name: 'AdminPromptEdit',
    component: () => import('@/views/admin/PromptEdit.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/homepage',
    name: 'AdminHomepage',
    component: () => import('@/views/admin/HomepageConfig.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/carousel',
    name: 'AdminCarousel',
    component: () => import('@/views/admin/CarouselConfig.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/contact',
    name: 'AdminContact',
    component: () => import('@/views/admin/ContactConfig.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/investment-dashboard',
    name: 'InvestmentDashboard',
    component: () => import('@/views/DashboardView.vue'),
    meta: { requiresBusinessAuth: true }
  },
  {
    path: '/investment',
    name: 'Investment',
    component: () => import('@/views/InvestmentView.vue'),
    meta: { requiresBusinessAuth: true }
  },
  {
    path: '/investment-activity',
    name: 'InvestmentActivity',
    component: () => import('@/views/ActivityView.vue'),
    meta: { requiresBusinessAuth: true }
  },
  {
    path: '/investment-demand',
    name: 'InvestmentDemand',
    component: () => import('@/views/DemandView.vue'),
    meta: { requiresBusinessAuth: true }
  },
  {
    path: '/investment-activity-ledger',
    name: 'InvestmentActivityLedger',
    component: () => import('@/views/ActivityLedgerView.vue'),
    meta: { requiresBusinessAuth: true }
  },
  // ---- 在建项目库 ----
  {
    path: '/construction-dashboard',
    name: 'ConstructionDashboard',
    component: () => import('@/views/ConstructionDashboardView.vue'),
    meta: { requiresBusinessAuth: true }
  },
  {
    path: '/construction',
    name: 'Construction',
    component: () => import('@/views/ConstructionView.vue'),
    meta: { requiresBusinessAuth: true }
  },
  {
    path: '/construction-progress',
    name: 'ConstructionProgress',
    component: () => import('@/views/ConstructionProgressView.vue'),
    meta: { requiresBusinessAuth: true }
  },
  {
    path: '/construction-issues',
    name: 'ConstructionIssues',
    component: () => import('@/views/ConstructionIssuesView.vue'),
    meta: { requiresBusinessAuth: true }
  },
  // ---- AI 工具箱（前台） ----
  {
    path: '/lead',
    name: 'Lead',
    component: () => import('@/views/LeadView.vue'),
    meta: { requiresBusinessAuth: true }
  },
  {
    path: '/knowledge',
    name: 'Knowledge',
    component: () => import('@/views/KnowledgeView.vue'),
    meta: { requiresBusinessAuth: true }
  },
  {
    path: '/knowledge/drafts',
    name: 'KnowledgeDrafts',
    component: () => import('@/views/KnowledgeDrafts.vue'),
    meta: { requiresBusinessAuth: true }
  },
  // ---- 录音识别（独立入口，复用现有 ASR 能力） ----
  {
    path: '/audio-transcribe',
    name: 'AudioTranscribe',
    component: () => import('@/views/AudioTranscribeView.vue'),
    meta: { requiresBusinessAuth: true }
  },
  // ---- 公文写作 ----
  {
    path: '/official-doc',
    name: 'OfficialDoc',
    component: () => import('@/views/OfficialDocView.vue'),
    meta: { requiresBusinessAuth: true }
  },
  // ---- 工作日历 ----
  {
    path: '/work-calendar',
    name: 'WorkCalendar',
    component: () => import('@/views/WorkCalendarView.vue'),
    meta: { requiresBusinessAuth: true }
  },
  // ---- 产业链招商智能分析 ----
  {
    path: '/chain',
    name: 'ChainAnalysis',
    component: () => import('@/views/ChainView.vue'),
    meta: { requiresBusinessAuth: true }
  },
  // ---- 揭榜挂帅（已屏蔽）----
  // {
  //   path: '/bidding',
  //   name: 'Bidding',
  //   component: () => import('@/views/BiddingView.vue'),
  //   meta: { requiresBusinessAuth: true }
  // },
  // {
  //   path: '/bidding-dashboard',
  //   name: 'BiddingDashboard',
  //   component: () => import('@/views/BiddingDashboardView.vue'),
  //   meta: { requiresBusinessAuth: true }
  // },
  // // ---- 揭榜挂帅 对外门户（揭榜方，匿名可浏览）----
  // {
  //   path: '/bidding-portal',
  //   name: 'BiddingPortal',
  //   component: () => import('@/views/BiddingPortal.vue')
  // },
  // ---- 管理后台 ----
  {
    path: '/admin/investment',
    name: 'AdminInvestment',
    component: () => import('@/views/admin/InvestmentList.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/activity',
    name: 'AdminActivity',
    component: () => import('@/views/admin/ActivityList.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/text-correction/:id',
    name: 'TextCorrection',
    component: () => import('@/views/admin/TextCorrectionView.vue'),
    meta: { requiresDualAuth: true },
    props: true
  },
  {
    path: '/admin/demand',
    name: 'AdminDemand',
    component: () => import('@/views/admin/DemandList.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/import-config',
    name: 'AdminImportConfig',
    component: () => import('@/views/admin/ImportConfig.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/export-config',
    name: 'AdminExportConfig',
    component: () => import('@/views/admin/ExportConfig.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/activity-import-config',
    name: 'AdminActivityImportConfig',
    component: () => import('@/views/admin/ActivityImportConfig.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/demand-import-config',
    name: 'AdminDemandImportConfig',
    component: () => import('@/views/admin/DemandImportConfig.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/dict',
    name: 'AdminDict',
    component: () => import('@/views/admin/DictConfig.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/message-rules',
    name: 'AdminMessageRules',
    component: () => import('@/views/admin/MessageRuleConfig.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/activity-export-config',
    name: 'AdminActivityExportConfig',
    component: () => import('@/views/admin/ActivityExportConfig.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/construction-export-config',
    name: 'AdminConstructionExportConfig',
    component: () => import('@/views/admin/ConstructionExportConfig.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/issue',
    name: 'AdminIssue',
    component: () => import('@/views/admin/IssueList.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/print-templates',
    name: 'AdminPrintTemplates',
    component: () => import('@/views/admin/PrintTemplateManage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/promo-video',
    name: 'AdminPromoVideo',
    component: () => import('@/views/admin/PromoVideoManage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/staff',
    name: 'AdminStaff',
    component: () => import('@/views/admin/StaffList.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/business-users',
    name: 'AdminBusinessUsers',
    component: () => import('@/views/admin/BusinessUserList.vue'),
    meta: { requiresAuth: true }
  },
  // ---- 管理后台 AI 工具箱 ----
  {
    path: '/admin/lead',
    name: 'AdminLead',
    component: () => import('@/views/admin/LeadList.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/knowledge',
    name: 'AdminKnowledge',
    component: () => import('@/views/admin/KnowledgeList.vue'),
    meta: { requiresAuth: true }
  },
  // ---- 管理后台 揭榜挂帅 ----
  {
    path: '/admin/bidding',
    name: 'AdminBidding',
    component: () => import('@/views/admin/BiddingList.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/bidding-users',
    name: 'AdminBiddingUsers',
    component: () => import('@/views/admin/BiddingUsers.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/debug',
    name: 'Debug',
    component: () => import('@/views/DebugView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫 - 后台页面需要登录（AdminUser）
// 业务页面需要登录（BusinessUser）
// 缓存鉴权结果，避免每次导航都发起阻塞式 HTTP 请求

let _adminAuthCache = { checked: false, valid: false, promise: null }
let _businessAuthCache = { checked: false, valid: false, promise: null }

function _checkAdminAuth() {
  if (_adminAuthCache.checked) {
    return Promise.resolve(_adminAuthCache.valid)
  }
  // 并发去重：多个守卫同时触发时复用同一个 promise
  if (_adminAuthCache.promise) return _adminAuthCache.promise
  _adminAuthCache.promise = fetch('/api/admin/check', { credentials: 'include' })
    .then(r => r.json())
    .then(d => {
      _adminAuthCache.valid = d.code === 0
      _adminAuthCache.checked = true
      return _adminAuthCache.valid
    })
    .catch(() => {
      _adminAuthCache.valid = false
      _adminAuthCache.checked = true
      return false
    })
    .finally(() => { _adminAuthCache.promise = null })
  return _adminAuthCache.promise
}

function _checkBusinessAuth() {
  if (_businessAuthCache.checked) {
    return Promise.resolve(_businessAuthCache.valid)
  }
  if (_businessAuthCache.promise) return _businessAuthCache.promise
  _businessAuthCache.promise = fetch('/api/auth/check', { credentials: 'include' })
    .then(r => r.json())
    .then(d => {
      _businessAuthCache.valid = d.code === 0
      _businessAuthCache.checked = true
      return _businessAuthCache.valid
    })
    .catch(() => {
      _businessAuthCache.valid = false
      _businessAuthCache.checked = true
      return false
    })
    .finally(() => { _businessAuthCache.promise = null })
  return _businessAuthCache.promise
}

// 登录/登出后调用，清除缓存强制重新检查
export function clearAuthCache() {
  _adminAuthCache = { checked: false, valid: false, promise: null }
  _businessAuthCache = { checked: false, valid: false, promise: null }
}

router.beforeEach(async (to, from, next) => {
  if (to.meta.requiresAuth) {
    const ok = await _checkAdminAuth()
    if (ok) { next() } else { next('/admin/login') }
    return
  }

  // 双重认证路由：admin 或 business 用户均可访问（与后端 dual_login_required 对齐）
  if (to.meta.requiresDualAuth) {
    const [adminOk, bizOk] = await Promise.all([_checkAdminAuth(), _checkBusinessAuth()])
    if (adminOk || bizOk) { next() } else { next('/admin/login') }
    return
  }

  if (to.meta.requiresBusinessAuth) {
    const ok = await _checkBusinessAuth()
    if (ok) { next() } else { next('/') }
    return
  }

  next()
})

// 设置浏览器标题
router.afterEach((to) => {
  if (to.path.startsWith('/admin')) {
    document.title = '招商平台后台管理'
  } else {
    document.title = '襄阳国家农高区招商平台'
  }
})

export default router
