import fs from 'fs';

// Read the todo file
const todo = JSON.parse(fs.readFileSync('reference/todo.json', 'utf8'));
const missing = todo.missing;

// Translations for all missing keys
const translations = {
  // Sidebar WSL
  "sidebar.wslMoved.hiddenToastStillOnHost": "Vẫn nằm trong {{distro}}.",

  // Browser Google Cookie Clear
  "browser.googleCookieClear.explanationUpdated": "Orca nhập cookie phiên Google và bỏ qua cookie toàn vẹn gắn thiết bị. Nếu Google bị kẹt ở tài khoản sai hoặc liên tục đăng xuất bạn, hãy xóa cookie Google khỏi hồ sơ đang hoạt động, sau đó đăng nhập lại. Các trang khác vẫn giữ đăng nhập.",

  // Browser New Tab
  "browser.newTab.checks.canceled": "Đã huỷ kiểm tra",

  // Browser History
  "browser.history.showMore": "Xem thêm ({{count}} mục còn lại)",

  // Browser Import
  "browser.import.unavailableInWeb": "Nhập dữ liệu trình duyệt không khả dụng trên ứng dụng web.",
  "browser.import.menuItem": "Nhập dữ liệu trình duyệt…",
  "browser.import.fileImported": "Đã nhập {{count}} cookie từ tệp.",
  "browser.import.category.passwords": "Mật khẩu đã lưu",
  "browser.import.category.cookies": "Cookie",
  "browser.import.category.history": "Lịch sử duyệt web",
  "browser.import.category.extensions": "Tiện ích mở rộng",
  "browser.import.completeTitle": "Nhập xong",
  "browser.import.retry": "Thử lại",
  "browser.import.done": "Xong",
  "browser.import.title": "Nhập từ trình duyệt của bạn",
  "browser.import.subtitle": "Chọn dữ liệu để đưa vào trình duyệt tích hợp",
  "browser.import.fromLabel": "Từ",
  "browser.import.closeBrowserHint": "Đóng hoàn toàn {{browser}} trước khi nhập",
  "browser.import.sshDestinationHint": "Cookie nhập vào {{host}}; mật khẩu, lịch sử, tiện ích mở rộng lưu trên thiết bị này.",
  "browser.import.noBrowsers": "Không tìm thấy trình duyệt được hỗ trợ trên thiết bị này.",
  "browser.import.detectingBrowsers": "Đang tìm trình duyệt đã cài…",
  "browser.import.chromiumOnly": "Chỉ trình duyệt Chromium",
  "browser.import.fromFile": "Tệp cookie…",
  "browser.import.cancel": "Huỷ",
  "browser.import.importing": "Đang nhập…",
  "browser.import.submit": "Nhập",
  "browser.import.result.passwordsCount": "{{count}} mật khẩu đã thêm",
  "browser.import.result.cookiesCount": "{{count}} cookie đã nhập",
  "browser.import.result.historyCount": "{{count}} trang đã nhập",
  "browser.import.result.extensionsCount": "{{count}} đã cài",
  "browser.import.result.extensionsAlready": "{{count}} đã cài sẵn",
  "browser.import.cookieWarning.undecryptable": "{{count}} cookie không giải mã được. Hãy thử đóng trình duyệt hoặc nhập tệp cookie.",
  "browser.import.cookieWarning.partitionSkipped": "{{count}} cookie có phân vùng trang web không đọc được.",
  "browser.import.cookieWarning.writeRejected": "{{count}} cookie không thể ghi vào phiên.",
  "browser.import.actionShort": "Nhập",
  "browser.import.completeSubtitle": "Tóm tắt cho {{browser}}",
  "browser.import.completeSubtitleGeneric": "Xem kết quả nhập bên dưới",
  "browser.import.remoteCookiesOnlyHint": "Cookie nhập vào {{host}}. Mật khẩu, lịch sử, tiện ích mở rộng chỉ áp dụng cho hồ sơ cục bộ.",
  "browser.import.localProfilesOnly": "Chỉ hồ sơ cục bộ",
  "browser.import.status.success": "Đã nhập",
  "browser.import.status.warning": "Đã nhập có cảnh báo",
  "browser.import.status.error": "Thất bại",

  // Settings Browser Passwords
  "settings.browser.passwords.importFromBrowser": "Từ trình duyệt khác…",

  // Settings Agents
  "settings.agents.chatCommandTerminalOnly": "Cài đặt Command chỉ áp dụng khi {{agent}} mở trong CLI. Cuộc trò chuyện khởi chạy {{agent}} với {{command}}.",

  // Settings Bots Permissions
  "settings.bots.permissionDefaultShort": "Mặc định",
  "settings.bots.permissionDefaultTooltip": "Từ Settings → Agents",
  "settings.bots.permissionDefaultTooltipOnHost": "Từ Settings → Agents trên {{host}}",
  "settings.bots.permissionDefaultTooltipFallback": "Từ Settings → Agents. {{agent}} không có {{configured}}, nên nó khởi động ở {{mode}}.",
  "settings.bots.permissionDefaultTooltipFallbackOnHost": "Từ Settings → Agents trên {{host}}. {{agent}} không có {{configured}}, nên nó khởi động ở {{mode}}.",
  "settings.bots.permissionOwnDescription": "Dùng cài đặt quyền của {{agent}}",
  "settings.bots.permissionPinned": "{{name}} luôn khởi động ở {{mode}}",
  "settings.bots.permissionReset": "Đặt lại mặc định",
  "settings.bots.permissionHostOffline": "{{host}} ngoại tuyến",
  "settings.bots.permissionUnknown": "Không xác định",
  "settings.bots.permissionHostUnreadable": "Mặc định: không thể đọc {{host}} lúc này · Từ {{link}}",
  "settings.bots.permissionHostUnreadableOnHost": "Mặc định: không thể đọc {{host}} lúc này · Từ {{link}} trên {{host}}",
  "settings.bots.tools.hostMcpHostDefault": "Dùng cài đặt không gian làm việc MCP của máy chủ này",

  // Settings Bots Discord
  "settings.bots.discordStatus.checking": "Đang kiểm tra",
  "settings.bots.discordStatus.unknown": "Không kiểm tra được",
  "settings.bots.discordStatus.linkDiscord": "Kết nối Discord",
  "settings.bots.discordStatus.notInstalled": "Chưa cài đặt",
  "settings.bots.noDiscordBots": "Chưa có bot nào trên Discord",

  // Settings Notifications Perf Notices
  "settings.notifications.perfNotices.search.chat": "trò chuyện",
  "settings.notifications.perfNotices.search.history": "lịch sử",
  "settings.notifications.perfNotices.orcaChatHistory.label": "Lịch sử trò chuyện lớn",
  "settings.notifications.perfNotices.orcaChatHistory.description": "Đề xuất xóa trò chuyện Orca cùng không gian làm việc khi lịch sử trò chuyện quá lớn.",

  // Settings Projects
  "settings.projects.overviewDescription": "Chọn dự án để cấu hình kho mã, secret, hook và mặc định không gian làm việc.",

  // Auto Lib Execution Host Facts
  "auto.lib.executionHostFacts.relayedWslHostMachine": "máy tính nó chạy trên",
  "auto.lib.executionHostFacts.relayedWslHostMachineOffline": "Orca trên {{machine}} chưa kết nối. Kết nối lại, sau đó thử lại.",
  "auto.lib.executionHostFacts.relayedWslHostNeedsUpdate": "Cập nhật Orca trong máy chủ WSL này trên {{machine}} để chạy agent trên đó từ đây.",
  "auto.lib.executionHostFacts.relayedWslHostStopped": "Máy chủ WSL này đã dừng. Khởi động nó trong Orca trên {{machine}}, sau đó thử lại.",
  "auto.lib.executionHostFacts.relayedWslHostUnreachable": "{{machine}} không thể đến máy chủ WSL này lúc này. Nếu nó đã dừng, hãy khởi động trong Orca trên {{machine}}, sau đó thử lại.",

  // Auto Components Terminal Pane
  "auto.components.terminal.pane.TerminalErrorToast.wslBridgeDistroMissing": "Tệp dự án này nằm trong distro đó. Nếu bạn đã gỡ nó, hãy cài lại hoặc nhập vào, hoặc xóa dự án khỏi Orca.",

  // Auto Components Tab Bar
  "auto.components.tab.bar.QuickLaunchButton.hostChecking": "Đang kiểm tra máy chủ này…",

  // Auto Components Status Bar
  "auto.components.status.bar.StatusBar.rateLimitResetsUnsupportedAntigravity_one": "{{count}} lần đặt lại có sẵn · nhận trong Antigravity",
  "auto.components.status.bar.StatusBar.rateLimitResetsUnsupportedAntigravity_other": "{{count}} lần đặt lại có sẵn · nhận trong Antigravity",
  "auto.components.status.bar.StatusBar.resetMinuteSuffix": "p",
  "auto.components.status.bar.StatusBar.resetHourSuffix": "g",
  "auto.components.status.bar.StatusBar.resetDaySuffix": "ngày",

  // Auto Components Settings
  "auto.components.settings.ProjectWindowsRuntimeSetting.distroMissingUnnamed": "Distro WSL của dự án này chưa cài đặt. Chọn distro đã cài hoặc chuyển dự án sang Windows.",
  "auto.components.settings.ProjectWindowsRuntimeSetting.followsGlobalDefault": "Dự án này theo mặc định trong Settings > Project Runtime.",
  "auto.components.settings.RemoteServerUpdateStatus.disabledByHostPolicyHelp": "Cập nhật từ xa đang tắt: quản trị viên máy chủ này tắt cập nhật Orca.",
  "auto.components.settings.DeepSeekAccountsSection.keyStoredOnHostHelpNoName": "Lưu trên máy chủ từ xa và chỉ gửi từ đó đến api.deepseek.com để kiểm tra số dư. Ưu tiên hơn DEEPSEEK_API_KEY.",
  "auto.components.settings.DeepSeekAccountsSection.usingEnvOnHostHelpNoName": "Orca đọc DEEPSEEK_API_KEY từ môi trường máy chủ từ xa. Lưu khóa bên dưới để ghi đè.",
  "auto.components.settings.DeepSeekAccountsSection.notConfiguredOnHostHelpNoName": "Lưu khóa API DeepSeek bên dưới, hoặc đặt DEEPSEEK_API_KEY trên máy chủ từ xa.",

  // Auto Components Native Chat Resume Toast
  "auto.components.NativeChatResumeToast.groupNeedsYou_one": "Cần bạn · {{count}}",
  "auto.components.NativeChatResumeToast.groupNeedsYou_other": "Cần bạn · {{count}}",
  "auto.components.NativeChatResumeToast.groupResuming_one": "Đang tiếp tục · {{count}}",
  "auto.components.NativeChatResumeToast.groupResuming_other": "Đang tiếp tục · {{count}}",
  "auto.components.NativeChatResumeToast.groupStopped_one": "Đã dừng · {{count}}",
  "auto.components.NativeChatResumeToast.groupStopped_other": "Đã dừng · {{count}}",

  // Auto Runtime Remote Server Update Errors
  "auto.runtime.remoteServerUpdateErrors.serverPolicyBlocked": "Chính sách quản trị viên máy chủ này không cho phép cập nhật này.",

  // Components Native Chat Failure Words
  "components.native-chat.failureWords.agentSwitchUnavailable": "{{targetAgent}} không có sẵn trên máy tính chạy cuộc trò chuyện này, nên cuộc trò chuyện vẫn ở {{agent}}. Cài {{targetAgent}} đó hoặc chọn agent khác.",
  "components.native-chat.failureWords.agentSwitchNoAccount": "Không thể chuyển sang {{targetAgent}}: nó chưa đăng nhập ở đây. Đăng nhập vào {{targetAgent}}, sau đó gửi tin nhắn này lại. Cuộc trò chuyện này vẫn ở {{agent}}.",
  "components.native-chat.failureWords.agentSwitchDropsApprovals": "{{targetAgent}} không thể hỏi trước khi hành động, nên cuộc trò chuyện này vẫn ở {{agent}} trong lúc nó xin phê duyệt.",
  "components.native-chat.failureWords.agentSwitchFailed": "Không thể chuyển agent, nên cuộc trò chuyện này vẫn ở {{agent}}.",
  "components.native-chat.failureWords.permissionCheckUnavailable": "{{agent}} không thể kiểm tra quyền công cụ. Một số hành động không chạy. Bạn có thể tiếp tục trong cuộc trò chuyện này.",

  // Components Native Chat Write Notice
  "components.native-chat.writeNotice.pickUnavailable": "Agent đó không có sẵn trên máy tính chạy cuộc trò chuyện này, nên cuộc trò chuyện vẫn ở agent của nó. Cài nó đó hoặc chọn agent khác.",

  // Components Native Chat Task List
  "components.native-chat.taskList.skipped": "Đã bỏ qua",
  "components.native-chat.taskList.failed": "Thất bại",
  "components.native-chat.taskList.skippedTask": "Đã bỏ qua {{task}}",
  "components.native-chat.taskList.failedTask": "Thất bại {{task}}",

  // Components Native Chat Notices
  "components.native-chat.notices.codexModelRerouted": "Codex chuyển mô hình: {{from}} → {{to}}.",

  // Components Native Chat Composer
  "components.native-chat.composer.mcpSkillConnecting": "Đang kết nối… skill của nó hiện ra khi sẵn sàng.",
  "components.native-chat.composer.mcpSkillNeedsSignIn": "Cần đăng nhập. Đăng nhập từ /mcp để dùng skill của nó.",
  "components.native-chat.composer.mcpSkillSignInNotShared": "Trò chuyện không thể kiểm tra máy chủ này để lấy skill: Claude Code giữ đăng nhập của nó.",
  "components.native-chat.composer.retryUpload": "Tải lên lại",
  "components.native-chat.composer.uploadFailed": "Tải lên thất bại",
  "components.native-chat.composer.uploadStalled": "Tải lên bị treo — kiểm tra kết nối và thử lại",
  "components.native-chat.composer.uploadingLabel": "Đang tải lên",
  "components.native-chat.composer.waitingForUpload": "Đợi tải lên xong…",
  "components.native-chat.composer.pasteSaving": "Đang lưu văn bản dán…",
  "components.native-chat.composer.mentionUnavailable": "Không thể gửi đến cuộc trò chuyện này",
  "components.native-chat.composer.mentionChecking": "Đang kiểm tra cuộc trò chuyện của bot…",
  "components.native-chat.composer.clearingHold": "Đang xóa cuộc trò chuyện này…",
  "components.native-chat.composer.sendingPreviousMessage": "Đang gửi tin nhắn trước…",
  "components.native-chat.composer.sendTemporarilyBlocked": "Không thể gửi lúc này — đợi hành động hiện tại xong",

  // Components Native Chat Status
  "components.native-chat.status.sendingTo": "Đang gửi đến {{agent}}…",

  // Components Native Chat Queued Messages
  "components.native-chat.queuedMessages.switchesTo": "Chuyển sang {{agent}}",

  // Components Native Chat Usage Limit Actions
  "components.native-chat.usageLimitActions.continueAutomatically": "Tiếp tục tự động",
  "components.native-chat.usageLimitActions.switchingAutomatically": "Chuyển tài khoản tự động",
  "components.native-chat.usageLimitActions.continuesAt": "Tiếp tục lúc {{time}}",
  "components.native-chat.usageLimitActions.switchAccountsAutomatically": "Chuyển tài khoản tự động",
  "components.native-chat.usageLimitActions.resumeOnReset": "Tiếp tục khi dùng lại được",
  "components.native-chat.usageLimitActions.resumeOnResetAt": "Tiếp tục khi dùng lại được ({{time}})",

  // Components Native Chat Usage Limit Auto Continue
  "components.native-chat.usageLimitAutoContinue.resumeFailed": "Không thể bật lại tiếp tục tự động. Thử lại.",

  // Components Native Chat Sign In Notice
  "components.native-chat.signInNotice.notSignedInOnAccount": "{{agent}} chưa đăng nhập trên {{account}}.",
  "components.native-chat.signInNotice.switchedAccountNotSignedIn": "Orca đã chuyển cuộc trò chuyện này sang {{account}}, mà chưa đăng nhập.",

  // Components Native Chat Harness Switch
  "components.native-chat.harnessSwitch.queuedMessageSwitchesTo": "Tin nhắn trong hàng đợi chuyển sang {{agent}}",
  "components.native-chat.harnessSwitch.thisServer": "máy chủ này",
  "components.native-chat.harnessSwitch.updateHostToSwitch": "Cập nhật Orca trên {{host}} để chuyển sang {{agent}}",
  "components.native-chat.harnessSwitch.hostOff": "{{host}} chưa thể chuyển agent",
  "components.native-chat.harnessSwitch.serverOff": "Máy chủ này chưa thể chuyển agent",
  "components.native-chat.harnessSwitch.hostUnreachable": "Không đến được {{host}}, nên không thể chuyển agent lúc này",

  // Components Native Chat Bot Fold
  "components.native-chat.botFold.importDone": "Nhập xong",

  // Components Native Chat Steer
  "components.native-chat.steer.unread": "Steer · chưa đọc",

  // Components Tab Bar Chat Rename
  "components.tab.bar.chatRename.hostUnreachable": "Orca không xác nhận được máy chủ của cuộc trò chuyện này có thể lưu tên. Thử lại khi nó đã kết nối.",
  "components.tab.bar.chatRename.windowOnly": "Đã đổi tên trong cửa sổ này thôi",
  "components.tab.bar.chatRename.windowOnlyUnavailable": "Lưu tên trò chuyện không khả dụng trên máy chủ này hoặc phiên bản Orca không tương thích, nên cửa sổ và thiết bị khác giữ tên cũ.",

  // Components Workspace Cleanup Browse
  "components.workspace.cleanup.browse.gitNotCheckedOffline": "Chưa kiểm tra (máy chủ ngoại tuyến)",
  "components.workspace.cleanup.browse.sortedByOldestActivity": "Sắp theo hoạt động cũ nhất",
  "components.workspace.cleanup.browse.sortedByRecentActivity": "Sắp theo hoạt động gần nhất",
  "components.workspace.cleanup.browse.sortedBy": "Sắp theo {{field}}",

  // Components Workspace Cleanup Review
  "components.workspace.cleanup.review.scannedJustNow": "Đã quét vừa rồi",
  "components.workspace.cleanup.review.scannedSecondsAgo": "Đã quét {{count}}s trước",
  "components.workspace.cleanup.review.scannedMinutesAgo": "Đã quét {{count}}p trước",
  "components.workspace.cleanup.review.scannedHoursAgo": "Đã quét {{count}}g trước",
  "components.workspace.cleanup.review.scannedWithSelections": "{{freshness}} · đã giữ lựa chọn",

  // Components Workspace Cleanup Row
  "components.workspace.cleanup.row.unreachableReconnectOnly": "Không đến được {{host}}. Kết nối lại để xóa.",
  "components.workspace.cleanup.row.lastActiveLabel": "Hoạt động cuối",
  "components.workspace.cleanup.row.activityUnknownShort": "Không rõ",
  "components.workspace.cleanup.row.lastActiveUnknownUnreachable": "Không rõ · Máy chủ từ xa {{host}} không đến được",
  "components.workspace.cleanup.row.lastActiveUnknownGitError": "Không rõ · Trạng thái Git không có",

  // Components Settings Native Chat
  "components.settings.nativeChat.usageLimitContinueForcedBySwitching": "Luôn bật khi Chuyển tài khoản tự động đang bật.",

  // Components Settings Mobile
  "components.settings.mobile.localOnlyNotice": "Điều khiển terminal và agent từ điện thoại. Cài đặt này áp dụng cho máy tính này, không phải {{host}}.",
  "components.settings.mobile.pairingLocalOnlyNotice": "Mã QR này dành cho máy tính này, không phải {{host}}.",

  // Components Settings Repository Hooks
  "components.settings.RepositoryHooksSection.orcaYamlApprovalTitle": "Scripts orca.yaml",
  "components.settings.RepositoryHooksSection.orcaYamlApprovalDescription": "Phê duyệt script kho chung để chạy mà không prompt.",
  "components.settings.RepositoryHooksSection.orcaYamlApproved": "Đã phê duyệt",
  "components.settings.RepositoryHooksSection.orcaYamlNeedsApproval": "Cần phê duyệt",
  "components.settings.RepositoryHooksSection.approveOrcaYaml": "Phê duyệt",
  "components.settings.RepositoryHooksSection.approveOrcaYamlAria": "Phê duyệt script orca.yaml",
  "components.settings.RepositoryHooksSection.revokeOrcaYamlApproval": "Thu hồi",
  "components.settings.RepositoryHooksSection.revokeOrcaYamlApprovalAria": "Thu hồi phê duyệt script orca.yaml",
  "components.settings.RepositoryHooksSection.keywordApprove": "approve",
  "components.settings.RepositoryHooksSection.keywordApproval": "approval",
  "components.settings.RepositoryHooksSection.keywordTrust": "trust",
  "components.settings.RepositoryHooksSection.keywordRevoke": "revoke",

  // Components Settings Workspace Cleanup Rules
  "components.settings.workspaceCleanup.rules.previewRuleAria": "Xem trước {{rule}}",
  "components.settings.workspaceCleanup.rules.workspaceCountWithSize_one": "1 không gian làm việc · {{size}}",
  "components.settings.workspaceCleanup.rules.workspaceCountWithSize_other": "{{count}} không gian làm việc · {{size}}",
  "components.settings.workspaceCleanup.rules.workspaceCount_one": "1 không gian làm việc",
  "components.settings.workspaceCleanup.rules.workspaceCount_other": "{{count}} không gian làm việc",
  "components.settings.workspaceCleanup.rules.matchingNowWithSize": "{{count}} khớp lúc này · {{size}}",
  "components.settings.workspaceCleanup.rules.matchingNow": "{{count}} khớp lúc này",
  "components.settings.workspaceCleanup.rules.workspaceCountWithSizeHide_one": "1 không gian làm việc · {{size}} · Ẩn",
  "components.settings.workspaceCleanup.rules.workspaceCountWithSizeHide_other": "{{count}} không gian làm việc · {{size}} · Ẩn",
  "components.settings.workspaceCleanup.rules.workspaceCountHide_one": "1 không gian làm việc · Ẩn",
  "components.settings.workspaceCleanup.rules.workspaceCountHide_other": "{{count}} không gian làm việc · Ẩn",
  "components.settings.workspaceCleanup.rules.previewMatches": "Xem trước khớp",
  "components.settings.workspaceCleanup.rules.previewEmpty": "Không có không gian làm việc nào khớp quy tắc này lúc này.",
  "components.settings.workspaceCleanup.rules.dryRunNote": "Chỉ chạy thử. Không xóa gì cho đến khi bạn bật quy tắc này.",
  "components.settings.workspaceCleanup.rules.nextRunNote": "Sẽ xóa ở lần chạy dọn dẹp tiếp theo.",

  // Components Settings Workspace Cleanup Reason
  "components.settings.workspaceCleanup.reason.mergedNumber": "{{label}} · #{{number}}",

  // Components Settings Repository Workspace Cleanup
  "components.settings.repository.workspaceCleanup.dialogRuleTitle": "quy tắc dọn dẹp cho {{name}}",
  "components.settings.repository.workspaceCleanup.paused": "Dọn dẹp tự động đang tạm dừng cho {{name}}.",
  "components.settings.repository.workspaceCleanup.followingGlobal": "Theo quy tắc Toàn cục: {{rules}}.",

  // Source Control Text Generation Errors
  "sourceControl.textGeneration.errors.claudeCliCannotRunToolFree": "Claude Code cần cập nhật.",

  // Source Control Multi Repo
  "sourceControl.multiRepo.updateHost": "Cập nhật Orca trên {{host}} (và trên máy tính nó đi qua) để thấy tất cả kho mã của Thư mục Nhiệm vụ này ở đây",
  "sourceControl.multiRepo.statusReadFailed": "Không đọc được kho mã của Thư mục Nhiệm vụ này. Commit và push tắt cho đến khi làm mới thành công.",
  "sourceControl.multiRepo.otherReposUnreadable": "Các kho mã khác của Thư mục Nhiệm vụ này không đọc được: {{reason}}",

  // Terminal Codex Restart
  "terminal.codexRestart.sharedWindowsHistory": "Orca không thể khởi động lại Codex an toàn với lịch sử dùng chung trên Windows. Thử Khởi động lại lần nữa, hoặc mở pane Codex mới trên tài khoản đã chọn.",

  // File Explorer Root
  "fileExplorer.root.startingDistro": "Đang khởi động {{distro}}…",

  // Accounts Automatic Switch Reason
  "accounts.automaticSwitchReason.noOtherAccount": "{{agent}} hết hạn dùng. Bạn chỉ có một tài khoản {{agent}} đã lưu, nên không có tài khoản nào để chuyển.",
  "accounts.automaticSwitchReason.allCoolingDown": "Tất cả tài khoản {{agent}} đã lưu đều hết hạn dùng. Cuộc trò chuyện này sẽ tiếp tục khi một tài khoản reset.",
  "accounts.automaticSwitchReason.allPaused": "{{agent}} hết hạn dùng và tài khoản khác của bạn đang tạm dừng. Bật lại một tài khoản trong Settings để chuyển.",
  "accounts.automaticSwitchReason.notSignedIn": "{{agent}} hết hạn dùng. Tài khoản khác cần đăng nhập lại trước khi Orca có thể chuyển.",
  "accounts.automaticSwitchReason.couldNotCheck": "Không kiểm tra được tài khoản {{agent}} khác, nên cuộc trò chuyện này vẫn ở tài khoản này.",
  "accounts.automaticSwitchReason.historyCannotMove": "{{agent}} hết hạn dùng, nhưng cuộc trò chuyện này không thể tiếp tục trên tài khoản khác. Bắt đầu trò chuyện mới để dùng tài khoản khác.",
  "accounts.automaticSwitchReason.onwardMoved": "{{from}} chưa đăng nhập. Đã chuyển sang {{to}}.",
  "accounts.automaticSwitchReason.onwardStopped": "{{from}} chưa đăng nhập, và không tài khoản {{agent}} nào khác sẵn sàng. Đăng nhập vào {{from}} để tiếp tục.",

  // Accounts Antigravity
  "accounts.antigravity.selectedAccount": "tài khoản đã chọn",
  "accounts.antigravity.terminalAccountFallbackActual": "Antigravity mở trên {{account}}",
  "accounts.antigravity.terminalAccountFallbackCurrent": "Antigravity mở mà không chuyển tài khoản",
  "accounts.antigravity.terminalAccountFallbackDescription": "Không thể dùng {{selected}}: {{reason}}",

  // Accounts Codex
  "accounts.codex.signInAgain": "Đăng nhập lại",

  // Accounts Rename
  "accounts.rename.inputLabel": "Tên tài khoản",

  // Accounts Row Menu
  "accounts.rowMenu.moreActions": "Thêm hành động",
  "accounts.rowMenu.moreActionsFor": "Thêm hành động cho {{label}}",
  "accounts.rowMenu.remove": "Gỡ…",

  // Workspace Deletion Branch Refusal
  "workspaceDeletion.branchRefusal.batchNoneDeleted_one": "Không xóa được {{count}} nhánh",
  "workspaceDeletion.branchRefusal.batchNoneDeleted_other": "Không xóa được {{count}} nhánh",
  "workspaceDeletion.branchRefusal.batchRow": "<branch/>: <reason/>",
  "workspaceDeletion.branchRefusal.moreCount_one": "+{{count}} nữa",
  "workspaceDeletion.branchRefusal.moreCount_other": "+{{count}} nữa",
  "workspaceDeletion.branchRefusal.notPending": "Không còn chờ xóa.",
  "workspaceDeletion.branchRefusal.checkedOut": "Đã checkout ở worktree khác.",
  "workspaceDeletion.branchRefusal.moved": "Đã thay đổi kể từ khi không gian làm việc bị xóa.",
  "workspaceDeletion.branchRefusal.hostAmbiguous": "Khớp với nhiều hơn một máy chủ.",
  "workspaceDeletion.branchRefusal.projectUnavailable": "Không tìm thấy dự án.",
  "workspaceDeletion.branchRefusal.runtimeUnavailable": "Máy chủ không có sẵn.",
  "workspaceDeletion.branchRefusal.folderWorkspace": "Không gian làm việc thư mục không có nhánh Git.",
  "workspaceDeletion.branchRefusal.missingCommit": "Không có commit đã lưu để so sánh.",
  "workspaceDeletion.branchRefusal.invalidName": "Tên nhánh không hợp lệ.",
  "workspaceDeletion.branchRefusal.singleTitle": "Không xóa được \"{{branch}}\"",
  "workspaceDeletion.branchRefusal.hostMultiplePending": "Đang chờ trên nhiều hơn một máy chủ.",
  "workspaceDeletion.branchRefusal.unknown": "Lỗi không mong đợi.",
  "workspaceDeletion.branchRefusal.details": "Chi tiết",
  "workspaceDeletion.branchRefusal.retry": "Thử lại",

  // Worktree Archive Trust
  "worktree.archiveTrust.inspectionFailed": "Không tải được orca.yaml để phê duyệt.",
  "worktree.archiveTrust.inspectionFailedDescription": "Kiểm tra máy chủ kho có đến được và orca.yaml hợp lệ, sau đó thử lại.",

  // Worktree Archive Warning
  "worktree.archiveWarning.orManualHowToRun": "Hoặc chạy script lưu trữ thủ công từ kho.",
  "worktree.archiveWarning.reviewAndApprove": "Xem & phê duyệt",

  // Updates Failure
  "updates.failure.profileStateRollbackRequired": "Bản dựng này trước lưu trữ hồ sơ SQLite. Thoát Orca và chạy \"{{command}}\" của CLI hiện tại cho từng hồ sơ trước khi cài thủ công.",

  // WSL Move Repair
  "wslMove.repair.action": "Sửa",
  "wslMove.repair.running": "Đang sửa…",
  "wslMove.repair.startFirst": "Khởi động nó, sau đó chọn Sửa lại.",
  "wslMove.repair.confirm": "Sửa trỏ các worktree này sang đường dẫn Linux ngay, trước khi di chuyển. Cho đến khi dự án chuyển sang máy chủ {{distro}}, Git cho Windows và Orca trên máy này không dùng được chúng, và Git cho Windows có thể sau đó dọn bản ghi của chúng. Không xóa gì lúc này.",
  "wslMove.repair.confirmAction": "Sửa cho việc di chuyển",
  "wslMove.repair.gitTooOld": "Cập nhật Git trong {{distro}} lên 2.31 trở lên (hiện có {{version}}), sau đó chọn Sửa lại.",
  "wslMove.repair.windowsGitTooOld": "Cập nhật Git cho Windows lên 2.31 trở lên (hiện có {{version}}), sau đó chọn Sửa lại.",
  "wslMove.repair.blockedTitle": "Sửa không thay đổi gì",
  "wslMove.repair.blockedMissing": "{{path}} (thư mục của nó mất)",
  "wslMove.repair.blockedOutOfReach": "{{path}} (Git này không đến được)",
  "wslMove.repair.blockedOtherRepo": "{{path}} (thư mục của nó giờ chứa worktree của kho khác)",
  "wslMove.repair.blockedWindowsGit": "Mọi worktree phải có thể sửa, và những cái này không: {{list}}. Với cái mà thư mục mất, chạy git worktree remove --force theo sau đường dẫn của nó trong dự án với Git cho Windows; với cái khác, kiểm tra git worktree list đó. Sau đó chọn Sửa lại.",
  "wslMove.repair.blockedWslGit": "Mọi worktree phải có thể sửa, và những cái này không: {{list}}. Với cái mà thư mục mất, chạy git worktree remove --force theo sau đường dẫn của nó trong dự án từ WSL; với cái khác, kiểm tra git worktree list đó. Sau đó chọn Sửa lại.",
  "wslMove.repair.done": "Đã sửa liên kết worktree.",
  "wslMove.repair.failed": "Orca không thể sửa worktree này. Không xóa gì. Kiểm tra bằng git worktree list, sau đó thử lại.",

  // WSL Move Preview
  "wslMove.preview.whyHost": "Việc sau đó chạy trong Linux, cạnh tệp của bạn, nên terminal, Git và thay đổi tệp nhanh và tin cậy hơn. Dự án của bạn không đổi.",

  // WSL Move Orchestrator
  "wslMove.orchestrator.moveToHost": "Chuyển sang máy chủ",
  "wslMove.orchestrator.removeHost": "Gỡ máy chủ…",
  "wslMove.orchestrator.distroGone": "{{distro}} không còn cài, nên dự án chuyển sang máy chủ của nó không mở được. Gỡ máy chủ để gỡ chúng khỏi Orca, hoặc cài lại {{distro}} để chuyển sang máy chủ mới của nó.",
  "wslMove.orchestrator.distroReplaced": "{{distro}} đã thay hoặc khôi phục kể từ khi dự án chuyển sang nó. Chuyển chúng sang máy chủ của nó, hoặc gỡ máy chủ khỏi Orca. Không xóa gì trong distro.",
  "wslMove.orchestrator.distroReplacedConnectFailed": "Không kết nối được máy chủ {{distro}}: {{error}}",
  "wslMove.orchestrator.distroReplacedUnreachable": "Không đến được {{distro}}. Khởi động nó, sau đó chọn Chuyển sang máy chủ lại.",
  "wslMove.orchestrator.distroReplacedFoldersUnreadable": "Không kiểm tra được thư mục dự án nào trong {{distro}}, nên không chuyển gì. Thử Chuyển sang máy chủ lại.",
  "wslMove.orchestrator.distroReplacedRegistryUnreadable": "Không đọc được danh sách distro WSL của Windows, nên không chuyển gì. Thử Chuyển sang máy chủ lại.",
  "wslMove.orchestrator.distroReplacedMoveRunning": "Một chuyển đến máy chủ {{distro}} đang chạy. Thử Chuyển sang máy chủ lại khi nó xong.",

  // WSL Move Bridge Prompt
  "wslMove.bridgePrompt.label": "Chuyển dự án sang máy chủ {{distro}}",
  "wslMove.bridgePrompt.titleOne": "Chuyển 1 dự án sang máy chủ {{distro}}",
  "wslMove.bridgePrompt.titleMany": "Chuyển {{n}} dự án sang máy chủ {{distro}}",
  "wslMove.bridgePrompt.why": "Git và terminal nhanh và tin cậy hơn.",
  "wslMove.bridgePrompt.waits": "Nếu còn thứ chạy trong các dự án này, việc chuyển chờ nó. Orca không d giùm.",
  "wslMove.bridgePrompt.move": "Chuyển…",
  "wslMove.bridgePrompt.notNow": "Không bây giờ",
  "wslMove.bridgePrompt.dontAskAgain": "Đừng hỏi nữa",
  "wslMove.bridgePrompt.choiceFailed": "Không lưu được lựa chọn. Thử lại.",
  "wslMove.bridgePrompt.choiceBusy": "Không lưu được lựa chọn đó trong khi {{distro}} bận. Thử lại chút nữa.",
  "wslMove.bridgePrompt.moveFailed": "Không thiết lập được máy chủ {{distro}}.",

  // WSL Move Removal Notice
  "wslMove.removalNotice.label": "Dự án WSL mở từ Windows trong {{distro}}",
  "wslMove.removalNotice.titleOne": "1 dự án trong {{distro}} mở từ Windows",
  "wslMove.removalNotice.titleMany": "{{n}} dự án trong {{distro}} mở từ Windows",
  "wslMove.removalNotice.why": "Cập nhật sau không mở dự án WSL từ Windows. Tệp của bạn ở nguyên chỗ.",
  "wslMove.removalNotice.switchOff": "Bật máy chủ WSL, sau đó chuyển chúng sang máy chủ {{distro}}.",
  "wslMove.removalNotice.declined": "Chuyển chúng sang máy chủ {{distro}} để tiếp tục dùng trong Orca.",
  "wslMove.removalNotice.copyCommand": "Sao chép lệnh",
  "wslMove.removalNotice.copied": "Đã sao chép lệnh",
  "wslMove.removalNotice.turnOn": "Bật máy chủ WSL",
  "wslMove.removalNotice.dismiss": "Bỏ qua",
  "wslMove.removalNotice.wsl1": "{{distro}} dùng WSL 1, không chạy được máy chủ Orca. Chuyển đổi bằng {{command}}, sau đó chuyển dự án sang máy chủ của nó, hoặc gỡ chúng khỏi Orca.",
  "wslMove.removalNotice.checkAgain": "Kiểm tra lại",

  // WSL Drive Runtime Ask
  "wslDriveRuntimeAsk.saveFailed": "Không lưu được lựa chọn. Thử lại.",
  "wslDriveRuntimeAsk.notNow": "Không bây giờ",
  "wslDriveRuntimeAsk.global.title": "Làm Windows thành môi trường chạy mặc định",
  "wslDriveRuntimeAsk.global.why": "Dự án mới chạy trong WSL mặc định. Orca ngừng hỗ trợ chạy agent trong WSL cho dự án trên ổ Windows, nên dự án mới nên chạy trên Windows, nơi agent có thể cần bạn đăng nhập lại. Dự án đang dùng WSL giữ nguyên, và giữ đăng nhập agent, cho đến khi bạn chọn cho từng cái.",
  "wslDriveRuntimeAsk.global.useWindows": "Dùng Windows",
  "wslDriveRuntimeAsk.global.movedWorkspace": "Agent trong không gian làm việc của {{name}} trong {{from}} sẽ khởi động với cài đặt {{to}}; terminal của nó vẫn khởi động trong {{from}}.",
  "wslDriveRuntimeAsk.global.movedWorkspaceFix": "Nếu không muốn vậy, hãy đặt dự án thành Windows hoặc distro riêng trong Settings trước.",
  "wslDriveRuntimeAsk.project.title": "Chạy {{name}} trên Windows",
  "wslDriveRuntimeAsk.project.why": "{{name}} trên ổ Windows nhưng chạy trong {{distro}}. Orca ngừng hỗ trợ đó, nên chạy trên Windows thay vào đó (khuyên dùng). Agent có thể cần bạn đăng nhập lại trên Windows.",
  "wslDriveRuntimeAsk.project.cloneOffer": "Để tiếp tục làm việc trong {{distro}}, hãy clone kho vào đó thay vào đó. Công việc chưa commit không sao chép qua.",
  "wslDriveRuntimeAsk.project.cloneLater": "Để tiếp tục làm việc trong {{distro}}, thêm nó làm máy chủ WSL trong Settings và clone kho đó. Công việc chưa commit không sao chép qua.",
  "wslDriveRuntimeAsk.project.review": "Terminal và agent mới trong {{name}} khởi động trên Windows. Tab và không gian làm việc của nó vẫn ở đó, nhưng trò chuyện bắt đầu trong WSL không thể tiếp tục trên Windows.",
  "wslDriveRuntimeAsk.project.runOnWindows": "Chạy trên Windows",
  "wslDriveRuntimeAsk.project.clone": "Clone vào {{distro}}",
  "wslDriveRuntimeAsk.project.confirm": "Chạy trên Windows",
  "wslDriveRuntimeAsk.project.lineEndings": "Cũng lưu core.autocrlf=true trong kho này, để Git chạy từ shell WSL đồng ý với Git cho Windows về kết thúc dòng.",
  "wslDriveRuntimeAsk.project.lineEndingsFailed": "Orca không đặt được core.autocrlf trong kho này.",
  "wslDriveRuntimeAsk.project.otherDistro": "Một không gian làm việc của {{name}} nằm trong {{otherDistro}}. Terminal của nó vẫn khởi động trong {{otherDistro}} bất kể bạn chọn gì.",
  "wslDriveRuntimeAsk.project.wslFolder": "Một phần của {{name}} nằm trong {{distro}}, nên nó không thể chuyển sang Windows toàn bộ. Clone kho ổ Windows của nó vào {{distro}}, hoặc gỡ thư mục WSL khỏi dự án trước.",
  "wslDriveRuntimeAsk.project.repairOneWay": "Sửa không hoàn tác được: những không gian làm việc đó sau chỉ dùng với Git cho Windows.",

  // Agent Picker
  "agentPicker.fewerModels": "Ít mô hình hơn",
  "agentPicker.openIn": "Mở trong",
  "agentPicker.surfaceChat": "Trò chuyện",
  "agentPicker.surfaceTerminal": "Terminal",

  // Bots New
  "bots.new.linkProject": "Kết nối dự án",
  "bots.new.removeProject": "Gỡ dự án",
  "bots.new.searchProjects": "Tìm dự án…",
  "bots.new.noProjectsMatch": "Không có dự án khớp",
  "bots.new.projectStandalone": "Không có (độc lập)",
  "bots.new.addProject": "Thêm dự án…",
  "bots.new.manageProjects": "Quản lý dự án",
  "bots.new.upload": "Tải lên",

  // Bots Connectors
  "bots.connectors.addAnotherServer": "Thêm máy chủ khác",

  // Bots Avatar Generate
  "bots.avatar.generate.signIn": "Đăng nhập",
  "bots.avatar.generate.signInAgent": "Đăng nhập vào {{agent}}",
  "bots.avatar.generate.signInToGenerate": "Đăng nhập để tạo…",
  "bots.avatar.generate.needsAgent": "Cần Codex hoặc Grok đã đăng nhập.",

  // Bots Apps
  "bots.apps.line.discord": "Kênh, luồng, và tin nhắn trực tiếp",

  // Bots Panel
  "bots.panel.projectRepoCount": "{{count}} kho",
  "bots.panel.linkedProjectSubtitle": "Ngữ cảnh dự án đã kết nối",
  "bots.panel.contextRepos": "Kho mã",
  "bots.panel.contextNoRepos": "Dự án độc lập (chưa có kho)",
  "bots.panel.contextEnvVars": "Biến môi trường",
  "bots.panel.contextEnvCount": "{{count}} kế thừa",
  "bots.panel.contextNone": "Không có",
  "bots.panel.contextSecrets": "Secret dự án",
  "bots.panel.contextSecretsGranted": "{{granted}} trong {{total}} đã cấp",
  "bots.panel.contextSkills": "Skill dự án",
  "bots.panel.contextSkillsLinked": "Đã kết nối",
  "bots.panel.contextInstructions": "Hướng dẫn",
  "bots.panel.contextMcp": "Máy chủ MCP dự án",
  "bots.panel.contextEnabled": "Đã bật",
  "bots.panel.manageInBotSettings": "Quản lý trong Cài đặt Bot",
  "bots.panel.openProjectSettings": "Mở Cài đặt Dự án",
  "bots.panel.projectSection": "Dự án",

  // Bots Cloud Sign In
  "bots.cloudSignIn.discord": "Discord kết nối qua Orca Cloud. Đăng nhập Orca để tiếp tục.",

  // Bots Discord Connect
  "bots.discord.connect.linked": "Đã kết nối Discord.",
  "bots.discord.connection.yourDefaultHere": "Mặc định của bạn ở đây: {{name}}",
  "bots.discord.connection.removeSharedNote": "Người trong {{server}} không còn hỏi được {{name}}, và người/nhóm Discord của nó ở đây bị xóa. Tài khoản bạn vẫn kết nối trong {{server}}; ngắt kết nối trong Settings › Discord nếu máy tính khác không dùng nữa.",
  "bots.discord.connection.removeLastNote": "Người trong {{server}} không còn hỏi được {{name}}, và người/nhóm Discord của nó ở đây bị xóa. Orca ngắt {{server}} khỏi tài khoản bạn và vẫn ở Discord nếu tài khoản Orca khác vẫn dùng nó.",
  "bots.discord.connection.removeConfirm": "Gỡ",
  "bots.discord.connection.disconnectRetryHint": "{{error}} Bạn có thể thử ngắt kết nối {{server}} lại trong Settings › Discord.",
  "bots.discord.connection.finishSetup": "Hoàn tất thiết lập",
  "bots.discord.connection.unlinked": "Kết nối tài khoản Discord để trả lời trong {{server}}.",
  "bots.discord.connection.notInstalled": "Orca chưa cài trong {{server}}.",
  "bots.discord.connection.keptOnOtherComputer": "Giữ {{server}} kết nối — vẫn dùng trên máy tính khác.",

  // Bots Discord Who Can Ask
  "bots.discord.whoCanAsk.deletedRole": "Nhóm đã xóa",
  "bots.discord.whoCanAsk.roleTag": "Nhóm Discord",
  "bots.discord.whoCanAsk.roleNote": "Ai có {{roles}} trong {{server}} đều có thể hỏi {{name}} và dùng công cụ của nó. Phê duyệt vẫn cần {{owner}}.",
  "bots.discord.whoCanAsk.addOneRole": "Thêm 1 nhóm",
  "bots.discord.whoCanAsk.addSelected": "Thêm {{count}}",
  "bots.discord.whoCanAsk.searchIn": "Tìm nhóm hoặc người Discord trong {{server}}",
  "bots.discord.whoCanAsk.rolesHeading": "Nhóm Discord",
  "bots.discord.whoCanAsk.peopleIn": "Đã thấy trong {{server}}",
  "bots.discord.whoCanAsk.add": "Thêm người hoặc nhóm Discord",
  "bots.discord.whoCanAsk.noMatch": "Không có nhóm hoặc người khớp \"{{query}}\"",
  "bots.discord.whoCanAsk.noMatchDetail": "Nhóm và người Discord mà Orca đã thấy trong {{server}} có thể thêm. Người khác nhận được phản hồi nhờ bạn.",
  "bots.discord.whoCanAsk.outsiders": "Mọi người khác trong {{server}} nhận được phản hồi nhờ bạn.",
  "bots.discord.whoCanAsk.needsSetup": "Hoàn tất thiết lập để kết nối Discord và cài Orca trong {{server}}, sau đó chọn nhóm hoặc người ở đây.",
  "bots.discord.whoCanAsk.you": "bạn",

  // Bots Discord Account
  "bots.discord.account.title": "Discord",
  "bots.discord.account.descriptionOnHost": "Mặc định cá nhân khi bạn nhắc @Orca mà không nói tên trên {{host}}.",
  "bots.discord.account.description": "Mặc định cá nhân khi bạn nhắc @Orca mà không nói tên, theo máy chủ và cho tin nhắn trực tiếp.",
  "bots.discord.account.disconnectTitle": "Ngắt kết nối {{server}}?",
  "bots.discord.account.disconnectNote": "Ngắt {{server}} khỏi tài khoản Orca của bạn. Đảm bảo máy tính khác trên tài khoản không còn dùng nó. Orca vẫn ở Discord nếu tài khoản Orca khác vẫn dùng nó.",
  "bots.discord.account.disconnect": "Ngắt kết nối",
  "bots.discord.account.dmAndFallback": "Tin nhắn trực tiếp và dự phòng",
  "bots.discord.account.linkedAs": "Đã kết nối làm @{{username}}",
  "bots.discord.account.globalDefaultLabel": "Mặc định của bạn cho tin nhắn trực tiếp và dự phòng",
  "bots.discord.account.noBotsInServer": "Không có bot trong máy chủ này",
  "bots.discord.account.yourDefaultHere": "Mặc định của bạn trong máy chủ này",
  "bots.discord.account.serverDefaultLabel": "Mặc định của bạn trong {{server}}",
  "bots.discord.account.linkFromApp": "Kết nối Discord từ Orca trên máy tính đã ghép với {{host}}.",
  "bots.discord.account.unlinked": "Thêm Discord từ Connectors hoặc Settings › Accounts › Linked accounts để kết nối tài khoản.",

  // Perf Notices
  "perfNotices.orcaChatHistory.title": "Dọn không gian từ trò chuyện cũ",
  "perfNotices.orcaChatHistory.description": "Trò chuyện đã lưu dùng {{size}}. Xóa trò chuyện từ không gian làm việc đã xóa để rảnh không gian.",
  "perfNotices.orcaChatHistory.review": "Xem cài đặt"
};

// Merge into locale
const locale = JSON.parse(fs.readFileSync('locales/vi-VN.json', 'utf8'));

function setNested(obj, path, value) {
  const keys = path.split('.');
  let current = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    if (!current[key] || typeof current[key] !== 'object') {
      current[key] = {};
    }
    current = current[key];
  }
  current[keys[keys.length - 1]] = value;
}

let added = 0;
let skipped = 0;
for (const [key, en] of Object.entries(missing)) {
  if (translations[key]) {
    setNested(locale, key, translations[key]);
    added++;
  } else {
    console.warn('Missing translation for:', key);
    skipped++;
  }
}

console.log(`Added: ${added}, Skipped: ${skipped}`);

fs.writeFileSync('locales/vi-VN.json', JSON.stringify(locale, null, 2) + '\n');
console.log('Done writing locales/vi-VN.json');