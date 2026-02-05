/**
 * 本地存储封装
 */

const STORAGE_PREFIX = 'bank_mp_'

export const storage = {
  /**
   * 设置存储
   */
  set<T>(key: string, value: T): void {
    try {
      wx.setStorageSync(STORAGE_PREFIX + key, JSON.stringify(value))
    } catch (e) {
      console.error('存储失败:', e)
    }
  },

  /**
   * 获取存储
   */
  get<T>(key: string, defaultValue?: T): T | undefined {
    try {
      const value = wx.getStorageSync(STORAGE_PREFIX + key)
      return value ? JSON.parse(value) : defaultValue
    } catch (e) {
      console.error('读取存储失败:', e)
      return defaultValue
    }
  },

  /**
   * 删除存储
   */
  remove(key: string): void {
    try {
      wx.removeStorageSync(STORAGE_PREFIX + key)
    } catch (e) {
      console.error('删除存储失败:', e)
    }
  },

  /**
   * 清空所有存储
   */
  clear(): void {
    try {
      wx.clearStorageSync()
    } catch (e) {
      console.error('清空存储失败:', e)
    }
  }
}
