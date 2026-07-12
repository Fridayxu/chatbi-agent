const zh = {
  // Header
  "app.title": "ChatBI Agent",
  "app.subtitle": "智能供应链数据分析 · 需求预测 · 库存优化 · 定价分析",

  // Empty state
  "empty.title": "ChatBI Agent",
  "empty.hint": "我是供应链数据分析助手。可以上传 CSV/Excel 数据进行需求预测、ABC分类、库存优化、促销分析等。支持文件上传、沙箱代码执行、会话记忆。",
  "empty.features": "📊 数据探索 · 🔮 需求预测 · 📦 库存优化 · 💰 定价分析 · 📎 文件上传",

  // Chat input
  "chat.placeholder": "输入分析需求…  ⏎ 发送 · Shift+⏎ 换行 · 📎 上传文件",
  "chat.hint": "ChatBI Agent · Harness Engineering 6-Layer Framework · EdgeOne Makers",

  // Preset questions
  "preset.1": "帮我分析上传的销售数据，做一个完整的EDA探索性分析。",
  "preset.2": "基于历史销售数据，进行ABC/XYZ分类，告诉我哪些产品是重点。",
  "preset.4": "计算最优安全库存和再订货点，设定95%服务水平。",
  "preset.screenshotEdgeOne": "分析促销活动对销量的影响，计算促销提升度。",
  "preset.skill.sandboxAlgorithms": "对比我的价格与竞争对手价格，计算价格弹性。",

  // Tool indicators
  "tool.commands": "终端命令",
  "tool.files": "文件操作",
  "tool.codeRunner": "代码解释器",
  "tool.browser": "浏览器",

  // Web search activity (in-bubble chip)
  "webSearch.error.wsaMissing": "搜索不可用，需配置 {0} API Key",
  "webSearch.error.wsaCta": "获取 Key",

  // Skill indicators
  "skill.sandboxAlgorithms": "沙箱算法执行",

  // Debug panel
  "debug.title": "传输流",
  "debug.events": "事件",
  "debug.clear": "清除",
  "debug.empty": "等待 SSE 事件...",
  "debug.emptyHint": "发送消息后，所有原始后端数据将在此处显示。",

  // Status & errors
  "status.error": "⚠️ 请求失败，请检查后端服务是否启动。",
  "status.stopped": "⏹ *已停止生成*",
  "status.backendError": "⚠️ 后端中断请求失败，服务端可能仍在运行。",

  // Language toggle
  "lang.switch": "English",

  // Sidebar
  "sidebar.label": "会话列表",
  "sidebar.title": "会话",
  "sidebar.newChat": "新建聊天",
  "sidebar.loading": "正在加载会话...",
  "sidebar.loadMore": "加载更多",
  "sidebar.loadingMore": "加载中...",
  "sidebar.emptyTitle": "暂无会话",
  "sidebar.emptyHint": "点击「新建聊天」开始第一段对话。",
  "sidebar.delete": "删除会话",
  "sidebar.deleteConfirm": "确定要永久删除这个会话吗？此操作不可恢复。",

  // Aria labels (button hover/screen-reader)
  "aria.send": "发送",
  "aria.clearHistory": "清除历史",
  "aria.stopGeneration": "停止生成",

  // ─── Floating bottom-right action badges ─────────────────────────────
  "floatingLink.deploy": "一键部署",
  "floatingLink.github": "GitHub",
} as const;

export default zh;
