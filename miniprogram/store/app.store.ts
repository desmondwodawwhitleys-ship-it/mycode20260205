/**
 * 应用全局状态管理
 */
import { observable, action } from 'mobx-miniprogram'

export const appStore = observable({
  // 状态
  systemInfo: null as WechatMiniprogram.SystemInfo | null,
  networkType: 'unknown' as string,
  isOnline: true,

  // 导航栏高度
  get navBarHeight() {
    if (!this.systemInfo) return 88
    const menuButton = wx.getMenuButtonBoundingClientRect()
    return menuButton.bottom + (menuButton.top - (this.systemInfo.statusBarHeight || 0))
  },

  get statusBarHeight() {
    return this.systemInfo?.statusBarHeight || 20
  },

  // Actions
  initSystemInfo: action(function (this: typeof appStore) {
    try {
      this.systemInfo = wx.getSystemInfoSync()
    } catch (e) {
      console.error('获取系统信息失败:', e)
    }
  }),

  setNetworkType: action(function (this: typeof appStore, type: string) {
    this.networkType = type
    this.isOnline = type !== 'none'
  }),

  checkNetwork: action(function (this: typeof appStore) {
    wx.getNetworkType({
      success: (res) => {
        this.setNetworkType(res.networkType)
      }
    })

    wx.onNetworkStatusChange((res) => {
      this.setNetworkType(res.networkType)
    })
  })
})
