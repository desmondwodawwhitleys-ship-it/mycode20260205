import { formatDate } from '../../utils/format'

interface LogFormData {
  completed: string
  planned: string
  issues: string
}

interface LogDetail extends LogFormData {
  submitTime: string
}

const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

Page({
  data: {
    currentDate: '',
    displayDate: '',
    hasLog: false,
    formData: {
      completed: '',
      planned: '',
      issues: ''
    } as LogFormData,
    logDetail: null as LogDetail | null
  },

  onLoad() {
    const today = formatDate(new Date(), 'YYYY-MM-DD')
    this.setData({ currentDate: today })
    this.updateDisplayDate(today)
    this.loadLog(today)
  },

  updateDisplayDate(dateStr: string) {
    const date = new Date(dateStr)
    const weekday = WEEKDAYS[date.getDay()]
    this.setData({
      displayDate: `${formatDate(date, 'MM月DD日')} ${weekday}`
    })
  },

  loadLog(date: string) {
    // 模拟：检查是否已有日志
    // 实际应从云函数获取
    const hasLog = Math.random() > 0.5

    if (hasLog) {
      this.setData({
        hasLog: true,
        logDetail: {
          completed: '1. 完成了客户A的贷款申请审核\n2. 处理了3笔转账业务\n3. 参加了下午的业务培训',
          planned: '1. 跟进客户B的理财需求\n2. 完成月度报表整理\n3. 回访新开户客户',
          issues: '建议增加自助设备的维护频率',
          submitTime: formatDate(new Date(), 'YYYY-MM-DD HH:mm')
        }
      })
    } else {
      this.setData({
        hasLog: false,
        formData: { completed: '', planned: '', issues: '' },
        logDetail: null
      })
    }
  },

  prevDay() {
    const current = new Date(this.data.currentDate)
    current.setDate(current.getDate() - 1)
    const newDate = formatDate(current, 'YYYY-MM-DD')
    this.setData({ currentDate: newDate })
    this.updateDisplayDate(newDate)
    this.loadLog(newDate)
  },

  nextDay() {
    const current = new Date(this.data.currentDate)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    if (current >= today) {
      wx.showToast({ title: '不能选择未来日期', icon: 'none' })
      return
    }

    current.setDate(current.getDate() + 1)
    const newDate = formatDate(current, 'YYYY-MM-DD')
    this.setData({ currentDate: newDate })
    this.updateDisplayDate(newDate)
    this.loadLog(newDate)
  },

  onDateChange(e: WechatMiniprogram.PickerChange) {
    const date = e.detail.value as string
    this.setData({ currentDate: date })
    this.updateDisplayDate(date)
    this.loadLog(date)
  },

  onInputCompleted(e: WechatMiniprogram.Input) {
    this.setData({ 'formData.completed': e.detail.value })
  },

  onInputPlanned(e: WechatMiniprogram.Input) {
    this.setData({ 'formData.planned': e.detail.value })
  },

  onInputIssues(e: WechatMiniprogram.Input) {
    this.setData({ 'formData.issues': e.detail.value })
  },

  submitLog() {
    const { completed, planned } = this.data.formData

    if (!completed.trim()) {
      wx.showToast({ title: '请填写今日完成工作', icon: 'none' })
      return
    }

    if (!planned.trim()) {
      wx.showToast({ title: '请填写明日工作计划', icon: 'none' })
      return
    }

    // 模拟提交
    wx.showLoading({ title: '提交中...' })
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({ title: '提交成功', icon: 'success' })
      this.setData({
        hasLog: true,
        logDetail: {
          ...this.data.formData,
          submitTime: formatDate(new Date(), 'YYYY-MM-DD HH:mm')
        }
      })
    }, 1000)
  }
})
