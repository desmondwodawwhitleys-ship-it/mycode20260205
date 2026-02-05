import { formatDate } from '../../utils/format'
import { TASK_STATUS_TEXT } from '../../utils/constants'

interface Task {
  _id: string
  title: string
  content: string
  status: string
  statusText: string
  priority: string
  priorityText: string
  deadline: string
  deadlineText: string
  isOverdue: boolean
  assignee: {
    nickname: string
    avatarUrl: string
  }
}

const PRIORITY_TEXT: Record<string, string> = {
  high: '紧急',
  medium: '普通',
  low: '低'
}

Page({
  data: {
    currentTab: 'all',
    tasks: [] as Task[],
    filteredTasks: [] as Task[]
  },

  onLoad() {
    this.loadTasks()
  },

  onShow() {
    this.loadTasks()
  },

  onPullDownRefresh() {
    this.loadTasks().finally(() => wx.stopPullDownRefresh())
  },

  async loadTasks() {
    // 模拟任务数据
    const now = new Date()
    const mockTasks: Task[] = [
      {
        _id: '1',
        title: '完成月度报表',
        content: '整理本月业绩数据，生成月度报表并提交给主管审核',
        status: 'pending',
        statusText: TASK_STATUS_TEXT.pending,
        priority: 'high',
        priorityText: PRIORITY_TEXT.high,
        deadline: formatDate(new Date(now.getTime() + 86400000), 'YYYY-MM-DD'),
        deadlineText: '明天',
        isOverdue: false,
        assignee: { nickname: '张三', avatarUrl: '' }
      },
      {
        _id: '2',
        title: '客户回访',
        content: '对本周新开户客户进行电话回访，了解服务满意度',
        status: 'in_progress',
        statusText: TASK_STATUS_TEXT.in_progress,
        priority: 'medium',
        priorityText: PRIORITY_TEXT.medium,
        deadline: formatDate(new Date(now.getTime() + 172800000), 'YYYY-MM-DD'),
        deadlineText: '后天',
        isOverdue: false,
        assignee: { nickname: '李四', avatarUrl: '' }
      },
      {
        _id: '3',
        title: '业务培训',
        content: '参加新产品业务培训，学习最新的理财产品知识',
        status: 'completed',
        statusText: TASK_STATUS_TEXT.completed,
        priority: 'low',
        priorityText: PRIORITY_TEXT.low,
        deadline: formatDate(new Date(now.getTime() - 86400000), 'YYYY-MM-DD'),
        deadlineText: '昨天',
        isOverdue: false,
        assignee: { nickname: '王五', avatarUrl: '' }
      }
    ]

    this.setData({ tasks: mockTasks })
    this.filterTasks()
  },

  filterTasks() {
    const { currentTab, tasks } = this.data
    let filtered = tasks

    if (currentTab !== 'all') {
      filtered = tasks.filter(t => t.status === currentTab)
    }

    this.setData({ filteredTasks: filtered })
  },

  switchTab(e: WechatMiniprogram.TouchEvent) {
    const tab = e.currentTarget.dataset.tab as string
    this.setData({ currentTab: tab })
    this.filterTasks()
  },

  viewTask(e: WechatMiniprogram.TouchEvent) {
    const id = e.currentTarget.dataset.id
    wx.showToast({ title: `查看任务 ${id}`, icon: 'none' })
  },

  createTask() {
    wx.showToast({ title: '新建任务功能开发中', icon: 'none' })
  }
})
