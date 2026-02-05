import { userStore } from '../../store/user.store'

const ROLE_TEXT: Record<string, string> = {
  admin: '管理员',
  manager: '主管',
  staff: '员工'
}

Page({
  data: {
    userInfo: null as any,
    roleText: '',
    isLoggedIn: false,
    pendingTaskCount: 3
  },

  onLoad() {
    this.loadUserInfo()
  },

  onShow() {
    this.loadUserInfo()
  },

  loadUserInfo() {
    const userInfo = userStore.userInfo
    const isLoggedIn = userStore.isLoggedIn

    this.setData({
      userInfo: userInfo || {
        profile: { nickname: '未登录', avatarUrl: '' }
      },
      roleText: userInfo ? ROLE_TEXT[userInfo.role] || '员工' : '',
      isLoggedIn
    })
  },

  chooseAvatar() {
    if (!this.data.isLoggedIn) {
      this.login()
      return
    }

    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFiles[0].tempFilePath
        // 实际应上传到云存储并更新用户信息
        wx.showToast({ title: '头像更新功能开发中', icon: 'none' })
      }
    })
  },

  async login() {
    try {
      await userStore.login()
      this.loadUserInfo()
      wx.showToast({ title: '登录成功', icon: 'success' })
    } catch (e) {
      wx.showToast({ title: '登录失败', icon: 'none' })
    }
  },

  logout() {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          userStore.logout()
          this.loadUserInfo()
          wx.showToast({ title: '已退出登录', icon: 'success' })
        }
      }
    })
  },

  goToMyLogs() {
    wx.navigateTo({ url: '/pages/log/log' })
  },

  goToMyTasks() {
    wx.switchTab({ url: '/pages/task/task' })
  },

  goToMySchedule() {
    wx.switchTab({ url: '/pages/schedule/schedule' })
  },

  goToSettings() {
    wx.showToast({ title: '设置功能开发中', icon: 'none' })
  },

  goToAbout() {
    wx.showToast({ title: '关于功能开发中', icon: 'none' })
  }
})
