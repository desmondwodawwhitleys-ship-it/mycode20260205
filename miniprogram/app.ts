import { userStore } from './store/user.store'

interface IAppOption {
  globalData: {
    userInfo: WechatMiniprogram.UserInfo | null
    isLoggedIn: boolean
    cloudEnv: string
  }
  checkLogin: () => Promise<boolean>
}

App<IAppOption>({
  globalData: {
    userInfo: null,
    isLoggedIn: false,
    cloudEnv: 'your-cloud-env-id'
  },

  onLaunch() {
    // 初始化云开发
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力')
      return
    }

    wx.cloud.init({
      env: this.globalData.cloudEnv,
      traceUser: true
    })

    // 检查登录状态
    this.checkLogin()
  },

  async checkLogin(): Promise<boolean> {
    try {
      const token = wx.getStorageSync('token')
      if (token) {
        this.globalData.isLoggedIn = true
        await userStore.loadUserInfo()
        return true
      }
      return false
    } catch (e) {
      console.error('检查登录状态失败:', e)
      return false
    }
  }
})
