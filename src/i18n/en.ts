const en = {
  // Header
  "app.title": "ChatBI Agent",
  "app.subtitle": "Supply Chain Analytics · Demand Forecasting · Inventory Optimization",

  // Empty state
  "empty.title": "ChatBI Agent",
  "empty.hint": "I'm a supply chain data analyst. Upload CSV/Excel for EDA, demand forecasting, ABC classification, inventory optimization, and pricing analysis. Supports file uploads, sandbox code execution, and session memory.",
  "empty.features": "📊 EDA · 🔮 Forecasting · 📦 Inventory · 💰 Pricing · 📎 File Upload",

  // Chat input
  "chat.placeholder": "Type your analysis request...  ⏎ Send · Shift+⏎ Newline",
  "chat.hint": "ChatBI Agent · Harness 6-Layer Framework · EdgeOne Makers",

  // Preset questions
  "preset.1": "Analyze uploaded sales data with a complete EDA analysis.",
  "preset.2": "Perform ABC/XYZ classification based on historical sales data.",
  "preset.4": "Calculate optimal safety stock and reorder points at 95% service level.",
  "preset.screenshotEdgeOne": "Analyze promotional impact on sales and calculate lift.",
  "preset.skill.sandboxAlgorithms": "Compare pricing with competitors and calculate price elasticity.",

  // Tool indicators
  "tool.commands": "Commands",
  "tool.files": "Files",
  "tool.codeRunner": "Code Runner",
  "tool.browser": "Browser",

  // Web search activity (in-bubble chip)
  "webSearch.error.wsaMissing": "Web search unavailable — needs a {0} API key",
  "webSearch.error.wsaCta": "Get a key",

  // Skill indicators
  "skill.sandboxAlgorithms": "Sandbox Algorithms",

  // Debug panel
  "debug.title": "Trace",
  "debug.events": "events",
  "debug.clear": "Clear",
  "debug.empty": "Waiting for SSE events...",
  "debug.emptyHint": "After sending a message, all raw backend data will be displayed here.",

  // Status & errors
  "status.error": "Request failed. Please check if the backend service is running.",
  "status.stopped": "⏹ *Generation stopped*",
  "status.backendError": "Backend abort request failed. The server may still be running.",

  // Language toggle
  "lang.switch": "中文",

  // Sidebar
  "sidebar.label": "Conversation list",
  "sidebar.title": "Chats",
  "sidebar.newChat": "New chat",
  "sidebar.loading": "Loading conversations...",
  "sidebar.loadMore": "Load more",
  "sidebar.loadingMore": "Loading...",
  "sidebar.emptyTitle": "No conversations yet",
  "sidebar.emptyHint": "Click \"New chat\" to start your first conversation.",
  "sidebar.delete": "Delete conversation",
  "sidebar.deleteConfirm": "Permanently delete this conversation? This cannot be undone.",

  // Aria labels (button hover/screen-reader)
  "aria.send": "Send",
  "aria.clearHistory": "Clear history",
  "aria.stopGeneration": "Stop generation",

  // ─── Floating bottom-right action badges ─────────────────────────────
  "floatingLink.deploy": "Deploy",
  "floatingLink.github": "GitHub",
} as const;

export default en;
