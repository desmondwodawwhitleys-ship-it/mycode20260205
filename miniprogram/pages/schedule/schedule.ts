import { formatDate } from '../../utils/format'
import { SHIFT_TYPE_TEXT } from '../../utils/constants'

interface DayItem {
  date: string
  day: number
  isCurrentMonth: boolean
  isToday: boolean
  isSelected: boolean
  shift?: string
}

interface ScheduleDetail {
  shift: string
  shiftText: string
  startTime?: string
  endTime?: string
  note?: string
}

Page({
  data: {
    weekdays: ['日', '一', '二', '三', '四', '五', '六'],
    currentYear: 0,
    currentMonth: 0,
    calendarDays: [] as DayItem[][],
    selectedDate: '',
    selectedSchedule: null as ScheduleDetail | null,
    scheduleMap: {} as Record<string, ScheduleDetail>
  },

  onLoad() {
    const now = new Date()
    this.setData({
      currentYear: now.getFullYear(),
      currentMonth: now.getMonth() + 1
    })
    this.generateCalendar()
    this.loadSchedules()
  },

  generateCalendar() {
    const { currentYear, currentMonth } = this.data
    const firstDay = new Date(currentYear, currentMonth - 1, 1)
    const lastDay = new Date(currentYear, currentMonth, 0)
    const startWeekday = firstDay.getDay()
    const daysInMonth = lastDay.getDate()

    const today = formatDate(new Date(), 'YYYY-MM-DD')
    const days: DayItem[] = []

    // 上月填充
    const prevMonthLastDay = new Date(currentYear, currentMonth - 1, 0).getDate()
    for (let i = startWeekday - 1; i >= 0; i--) {
      const day = prevMonthLastDay - i
      const date = formatDate(new Date(currentYear, currentMonth - 2, day), 'YYYY-MM-DD')
      days.push({ date, day, isCurrentMonth: false, isToday: false, isSelected: false })
    }

    // 当月
    for (let day = 1; day <= daysInMonth; day++) {
      const date = formatDate(new Date(currentYear, currentMonth - 1, day), 'YYYY-MM-DD')
      days.push({
        date,
        day,
        isCurrentMonth: true,
        isToday: date === today,
        isSelected: false,
        shift: this.data.scheduleMap[date]?.shift
      })
    }

    // 下月填充
    const remaining = 42 - days.length
    for (let day = 1; day <= remaining; day++) {
      const date = formatDate(new Date(currentYear, currentMonth, day), 'YYYY-MM-DD')
      days.push({ date, day, isCurrentMonth: false, isToday: false, isSelected: false })
    }

    // 分成6行
    const calendarDays: DayItem[][] = []
    for (let i = 0; i < 6; i++) {
      calendarDays.push(days.slice(i * 7, (i + 1) * 7))
    }

    this.setData({ calendarDays })
  },

  loadSchedules() {
    // 模拟排班数据
    const { currentYear, currentMonth } = this.data
    const scheduleMap: Record<string, ScheduleDetail> = {}

    for (let day = 1; day <= 28; day++) {
      const date = formatDate(new Date(currentYear, currentMonth - 1, day), 'YYYY-MM-DD')
      const shifts = ['morning', 'afternoon', 'full_day', 'rest']
      const shift = shifts[day % 4]
      scheduleMap[date] = {
        shift,
        shiftText: SHIFT_TYPE_TEXT[shift],
        startTime: shift === 'morning' ? '08:00' : shift === 'afternoon' ? '14:00' : '08:00',
        endTime: shift === 'morning' ? '14:00' : shift === 'afternoon' ? '20:00' : '20:00'
      }
    }

    this.setData({ scheduleMap }, () => this.generateCalendar())
  },

  prevMonth() {
    let { currentYear, currentMonth } = this.data
    currentMonth--
    if (currentMonth < 1) {
      currentMonth = 12
      currentYear--
    }
    this.setData({ currentYear, currentMonth }, () => {
      this.loadSchedules()
    })
  },

  nextMonth() {
    let { currentYear, currentMonth } = this.data
    currentMonth++
    if (currentMonth > 12) {
      currentMonth = 1
      currentYear++
    }
    this.setData({ currentYear, currentMonth }, () => {
      this.loadSchedules()
    })
  },

  selectDate(e: WechatMiniprogram.TouchEvent) {
    const date = e.currentTarget.dataset.date as string
    const schedule = this.data.scheduleMap[date]

    const calendarDays = this.data.calendarDays.map(row =>
      row.map(day => ({ ...day, isSelected: day.date === date }))
    )

    this.setData({
      calendarDays,
      selectedDate: date,
      selectedSchedule: schedule || null
    })
  },

  applySwap() {
    wx.showToast({ title: '调班申请功能开发中', icon: 'none' })
  }
})
