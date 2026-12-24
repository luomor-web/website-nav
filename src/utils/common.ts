/** 判断是否dev模式 */
export function isDev () {
  return import.meta.env.DEV
}

export function sectionId (title: string) {
  return title.trim().replace(/\s+/g, '-')
}

export function sectionIcon (title: string) {
  if (/搜索/.test(title)) return 'search'
  if (/AI|创意|生成|灵感/.test(title)) return 'spark'
  if (/音乐|视频|演示|动画/.test(title)) return 'video'
  if (/代码|开发|前端|组件|工具库|解决方案/.test(title)) return 'code'
  if (/设计|css|颜色|icon/i.test(title)) return 'pen'
  if (/图片|图标|设计资源/.test(title)) return 'image'
  if (/学习|知识|RSS/.test(title)) return 'book'
  if (/地图/.test(title)) return 'pin'
  if (/随机/.test(title)) return 'refresh'
  if (/文件|存储|部署/.test(title)) return 'layers'
  if (/关于/.test(title)) return 'message'
  return 'globe'
}
