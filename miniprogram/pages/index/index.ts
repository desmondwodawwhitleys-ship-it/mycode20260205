import { userStore } from '../../store/user.store'
import { formatDate } from '../../utils/format'

const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
const ROLE_TEXT: Record<string, string> = {
  admin: '管理员',
  manager: '主管',
  staff: '员工'
}

Page({
  data: {
    userInfo: null as any,
    roleText: '',
    currentDate: '',
    weekday: '',
    loading: false,
    indicators: [] as any[]
  },

  onLoad() {
    this.initDate()
    this.loadUserInfo()
    this.loadIndicators()
  },

  onShow() {
    this.loadUserInfo()
  },

  onPullDownRefresh() {
    Promise.all([this.loadUserInfo(), this.loadIndicators()])
      .finally(() => wx.stopPullDownRefresh())
  },

  initDate() {
    const now = new Date()
    this.setData({
      currentDate: formatDate(now, 'MM月DD日'),
      weekday: WEEKDAYS[now.getDay()]
    })
  },

  async loadUserInfo() {
    const userInfo = userStore.userInfo
    if (userInfo) {
      this.setData({
        userInfo,
        roleText: ROLE_TEXT[userInfo.role] || '员工'
      })
    }
  },

  async loadIndicators() {
    this.setData({ loading: true })

    // 模拟数据，实际应从云函数获取
    const mockIndicators = [
      { name: '存款余额', value: '1,234.56万', target: '1,500万', rate: 82, trend: 1, trendValue: 5.2 },
      { name: '贷款余额', value: '856.32万', target: '1,000万', rate: 86, trend: 1, trendValue: 3.8 },
      { name: '新增客户', value: '28户', target: '50户', rate: 56, trend: -1, trendValue: 2.1 },
      { name: '理财销售', value: '432.10万', target: '500万', rate: 86, trend: 1, trendValue: 8.5 }
    ]

    this.setData({
      indicators: mockIndicators,
      loading: false
    })
  },

  goToLog() {
    wx.navigateTo({ url: '/pages/log/log' })
  },

  goToNotice() {
    wx.navigateTo({ url: '/pages/notice/notice' })
  },

  goToSchedule() {
    wx.switchTab({ url: '/pages/schedule/schedule' })
  },

  goToTask() {
    wx.switchTab({ url: '/pages/task/task' })
  },

  viewAllIndicators() {
    wx.showToast({ title: '功能开发中', icon: 'none' })
  }
})
