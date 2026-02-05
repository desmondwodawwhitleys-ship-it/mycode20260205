import { getRelativeTime } from '../../utils/format'

interface Notice {
  _id: string
  title: string
  summary: string
  type: string
  typeText: string
  author: string
  timeText: string
  isRead: boolean
}

const TYPE_TEXT: Record<string, string> = {
  announcement: '公告',
  policy: '政策',
  training: '培训',
  other: '其他'
}

Page({
  data: {
    currentCategory: 'all',
    notices: [] as Notice[],
    filteredNotices: [] as Notice[]
  },

  onLoad() {
    this.loadNotices()
  },

  onPullDownRefresh() {
    this.loadNotices().finally(() => wx.stopPullDownRefresh())
  },

  async loadNotices() {
    // 模拟通知数据
    const mockNotices: Notice[] = [
      {
        _id: '1',
        title: '关于调整营业时间的通知',
        summary: '根据总行要求，自下月起营业时间调整为8:30-17:30，请各位同事知悉并做好相应准备。',
        type: 'announcement',
        typeText: TYPE_TEXT.announcement,
        author: '办公室',
        timeText: getRelativeTime(new Date(Date.now() - 3600000)),
        isRead: false
      },
      {
        _id: '2',
        title: '新版反洗钱政策解读',
        summary: '为贯彻落实最新反洗钱法规要求，现将相关政策要点进行解读，请全体员工认真学习。',
        type: 'policy',
        typeText: TYPE_TEXT.policy,
        author: '合规部',
        timeText: getRelativeTime(new Date(Date.now() - 86400000)),
        isRead: true
      },
      {
        _id: '3',
        title: '理财产品销售技巧培训',
        summary: '本周五下午2点将举办理财产品销售技巧培训，请相关岗位人员准时参加。',
        type: 'training',
        typeText: TYPE_TEXT.training,
        author: '培训中心',
        timeText: getRelativeTime(new Date(Date.now() - 172800000)),
        isRead: false
      }
    ]

    this.setData({ notices: mockNotices })
    this.filterNotices()
  },

  filterNotices() {
    const { currentCategory, notices } = this.data
    let filtered = notices

    if (currentCategory !== 'all') {
      filtered = notices.filter(n => n.type === currentCategory)
    }

    this.setData({ filteredNotices: filtered })
  },

  switchCategory(e: WechatMiniprogram.TouchEvent) {
    const category = e.currentTarget.dataset.category as string
    this.setData({ currentCategory: category })
    this.filterNotices()
  },

  viewNotice(e: WechatMiniprogram.TouchEvent) {
    const id = e.currentTarget.dataset.id
    // 标记为已读
    const notices = this.data.notices.map(n =>
      n._id === id ? { ...n, isRead: true } : n
    )
    this.setData({ notices })
    this.filterNotices()

    wx.showToast({ title: `查看通知 ${id}`, icon: 'none' })
  }
})
