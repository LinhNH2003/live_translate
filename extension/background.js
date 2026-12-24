// Bấm biểu tượng vừa mở thanh bên, vừa cấp quyền activeTab để thu âm tab đó.
// Không dùng openPanelOnActionClick vì cách đó không cấp activeTab.
chrome.action.onClicked.addListener((tab) => {
  chrome.sidePanel.open({ windowId: tab.windowId });
});
