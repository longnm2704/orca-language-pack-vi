# REVIEW — Vietnamese for Orca (`vi-VN`)

- **Ngày review:** 2026-12-11
- **Phiên bản plugin:** `1.4.0` (`orca-plugin.json`), commit `62c983b`
- **Baseline Orca:** `engines.orca >=1.4.304`, `reference/orca.json` có `version: 1.4.304`
- **Phạm vi:** toàn bộ repository (bản dịch, công cụ, workflow, tài liệu). Không sửa file nào ngoài `REVIEW.md`.

> Quy ước mức độ: 🔴 **Must Fix**: sai nghĩa, hỏng cấu trúc, ảnh hưởng trực tiếp người dùng · 🟡 **Should Improve**: nhất quán, UX, bảo trì · 🟢 **Nice to Have**: cải tiến thêm, không bắt buộc.
>
> Số dòng (`L…`) là số dòng trong `locales/vi-VN.json` tại commit `62c983b`.

---

## Mục lục

1. [Tổng quan dự án và đánh giá chung](#1-tổng-quan-dự-án-và-đánh-giá-chung)
2. [Chất lượng bản dịch](#2-chất-lượng-bản-dịch)
3. [Độ bao phủ translation keys](#3-độ-bao-phủ-translation-keys)
4. [Tính nhất quán của thuật ngữ và glossary đề xuất](#4-tính-nhất-quán-của-thuật-ngữ-và-glossary-đề-xuất)
5. [Trải nghiệm người dùng (UX Localization)](#5-trải-nghiệm-người-dùng-ux-localization)
6. [Cơ chế đồng bộ và tự động hóa](#6-cơ-chế-đồng-bộ-và-tự-động-hóa)
7. [Documentation và Repository](#7-documentation-và-repository)
8. [Danh sách vấn đề theo mức độ ưu tiên](#8-danh-sách-vấn-đề-theo-mức-độ-ưu-tiên)
9. [Đề xuất cải thiện và phương án thực hiện](#9-đề-xuất-cải-thiện-và-phương-án-thực-hiện)
10. [Kế hoạch hành động](#10-kế-hoạch-hành-động)
11. [Kết luận](#11-kết-luận)
- [Phụ lục: phương pháp và giới hạn của review](#phụ-lục-phương-pháp-và-giới-hạn-của-review)

---

## 1. Tổng quan dự án và đánh giá chung

Plugin là gói dữ liệu thuần (`"execution": "data"`), không có mã chạy trong Orca. Repo gọn: một file bản dịch, một reference tiếng Anh, hai script (validate, sync), hai danh sách thuật ngữ, hai workflow GitHub Actions và Makefile.

**Kết quả kiểm tra thực tế:**

| Hạng mục | Kết quả |
| --- | --- |
| `make validate` | ✅ 0 lỗi, 24.694 / 24.694 key |
| Validate với policy của Orca cài trên máy (`ORCA_RESOURCES=/Applications/Orca.app/Contents/Resources`) | ✅ `installedPolicy: passed` |
| Đồng bộ thử với tag release `v1.4.304` (chạy trên bản sao trong thư mục tạm, không đụng repo) | ⚠️ 6 key thiếu, 4 key có tiếng Anh khác, 209 key thừa so với bản release |
| Placeholder, inline code, URL, thẻ HTML | ✅ Khớp hoàn toàn (validator kiểm tra) |
| Lỗi nội dung không bị validator bắt | ❌ 1 chuỗi hỏng ký tự `\`, khoảng 10 chuỗi sai nghĩa rõ ràng |

**Đánh giá chung:** Hạ tầng (validator, keep-english, forbidden-terms, workflow) tốt hơn mức thường thấy ở một language pack cộng đồng. Phần lớn bản dịch đúng nghĩa, xưng "bạn" nhất quán, giữ thuật ngữ Git/agent hợp lý. Điểm yếu nằm ở ba chỗ:

1. **Một nhóm nhỏ bản dịch máy sai nghĩa hoặc vô nghĩa** mà validator không thể phát hiện (xem mục 2.1).
2. **Reference lấy từ nhánh `main` của Orca nhưng gắn nhãn là release `1.4.304`**, nên người dùng bản 1.4.304 vẫn thấy vài chuỗi tiếng Anh, và workflow kiểm tra hằng ngày sẽ mở lại issue vừa được đóng (mục 6.1).
3. **Thiếu nhất quán ở mức chính tả và từ vựng** (`hóa`/`hoá`, `Hủy`/`Huỷ`, `kho mã`/`kho lưu trữ`/`repo`, `tệp`/`tập tin`) do dịch theo từng đợt.

---

## 2. Chất lượng bản dịch

### 2.1. Bản dịch sai nghĩa hoặc hỏng (🔴 Must Fix)

| # | Translation Key (dòng) | Tiếng Anh | Bản dịch hiện tại | Đề xuất | Lý do |
|---|---|---|---|---|---|
| T1 | `wslDriveRuntimeAsk.global.why` (L30870) | New projects you add on a Windows drive (like C:\\) run in WSL by default. … | Dự án mới bạn thêm trên ổ Windows (như `C:\\\\\\\\\\\\\\\\\\\\`) … | Dịch lại theo tiếng Anh mới của Orca (xem T11), giữ đúng **một** dấu `\`: "…(như C:\\)…" trong JSON | Chuỗi JSON chứa 20 ký tự `\` ⇒ hiển thị `C:\\\\\\\\\\` (10 dấu). Lỗi do escape lặp khi ghép bản dịch. Validator không so số ký tự `\` |
| T2 | `auto.components.right.sidebar.github.refresh.error.copy.8c77434d6f` (L7169) | GitHub is rate-limiting requests. This panel refreshes once the limit resets. | GitHub là các yêu cầu giới hạn tỷ lệ. Bảng này sẽ làm mới sau khi đặt lại giới hạn. | GitHub đang giới hạn tốc độ yêu cầu. Bảng này sẽ làm mới khi giới hạn được đặt lại. | Sai ngữ pháp và sai nghĩa ("GitHub là các yêu cầu") |
| T3 | `auto.components.right.sidebar.github.refresh.error.copy.de088015e8` (L7172) | Couldn't refresh. GitHub is rate-limiting requests. Showing the last known status. | Không thể làm mới. GitHub là các yêu cầu giới hạn tỷ lệ. Hiển thị trạng thái được biết đến cuối cùng. | Không thể làm mới. GitHub đang giới hạn tốc độ yêu cầu. Đang hiển thị trạng thái gần nhất. | Như T2; "trạng thái được biết đến cuối cùng" là dịch từng chữ |
| T4 | `auto.components.feature.wall.agents.orchestration.UsageAccountsCard.6986b36708` (L4675) | Surface rate limits and swap accounts inline. | Giới hạn tỷ lệ bề mặt và tài khoản hoán đổi nội tuyến. | Xem giới hạn tốc độ và đổi tài khoản ngay tại chỗ. | "Surface" ở đây là động từ (hiển thị), bị dịch thành danh từ "bề mặt". Câu vô nghĩa |
| T5 | `components.settings.TerminalInteraction.copyTrimsGutterDescription` (L24675) | Drop the left gutter agent output is painted behind, so copied text is not indented. Only the indent every selected line shares is removed. | Thả đầu ra agent máng xối bên trái được sơn phía sau, do đó văn bản sao chép không bị thụt lề. Chỉ phần thụt lề của mỗi dòng chia sẻ đã chọn mới bị xóa. | Bỏ phần lề trái nằm sau đầu ra của agent để văn bản sao chép không bị thụt vào. Chỉ xóa phần thụt lề mà mọi dòng đã chọn cùng có. | "máng xối", "được sơn" là dịch máy từ "gutter", "painted"; câu không đọc được |
| T6 | `auto.components.settings.accounts.search.b40d5b6570` (L10565) | Optional account switching for Codex and live rate limit fetching. | Tùy chọn chuyển đổi tài khoản để lấy Codex và fetch giới hạn tỷ lệ trực tiếp. | Tùy chọn chuyển tài khoản Codex và lấy giới hạn tốc độ theo thời gian thực. | Sai quan hệ ngữ pháp ("chuyển đổi tài khoản để lấy Codex") |
| T7 | `auto.components.settings.agent-generated-tab-title-copy.b036c7a409` (L10672) | Derive short stable tab names from the first known agent prompt. Manual renames always win. | Lấy tên tab ổn định ngắn từ prompt agent được biết đến đầu tiên. Đổi tên thủ công luôn giành chiến thắng. | Đặt tên tab ngắn, cố định từ prompt đầu tiên của agent. Tên bạn tự đặt luôn được ưu tiên. | "giành chiến thắng" dịch từng chữ từ "win" |
| T8 | `auto.components.settings.AgentsPane.noAgentsDetected` (L7907) | No agents detected. If one is installed, the probe may have timed out. | Không phát hiện thấy agent nào. Nếu một cái được cài đặt, đầu dò có thể đã hết thời gian chờ. | Không tìm thấy agent nào. Nếu bạn đã cài một agent, lượt kiểm tra có thể đã hết thời gian chờ. | "đầu dò" (probe) là thuật ngữ phần cứng; "một cái" là văn nói |
| T9 | `sourceControl.multiRepo.batchCommitPlaceholder` (L29777) | Commit message for {{count}} selected repo(s)... | Commit message for {{count}} selected repo(s)... | Commit message cho {{count}} repo đã chọn... | Chưa dịch (vượt qua validator vì giống hệt tiếng Anh) |
| T10 | `settings.integrations.gitea.tokenNeedsServerUrlMessage` (L28971) | … so Orca only sends your token to your Gitea host. | … để Orca chỉ gửi mã thông báo của bạn đến máy chủ Gitea của bạn. | … để Orca chỉ gửi token đến máy chủ Gitea của bạn. | Vi phạm quy tắc `token` trong `keep-english.json`. Validator bỏ sót vì `tokenEnv` trong thẻ `<tokenEnv>` khớp regex (xem S5) |

**Cụm dịch máy phổ biến cần rà lại cùng lúc với T2–T8** (🟡):

| Mẫu | Số chuỗi | Ví dụ (dòng) | Hướng sửa |
|---|---|---|---|
| "giới hạn tỷ lệ" (rate limit) | 5 | L4675, L7169, L7172, L10565 và 1 chuỗi "tín dụng đặt lại giới hạn tỷ lệ Codex" | Thống nhất "giới hạn tốc độ" (đa số chuỗi đang dùng) |
| "một cái" thay cho đại từ "one" | 18 | `auto.components.automations.createDestination.noProjects` (L2565) "Thêm một cái ở đó"; L3378; L5685; L3247 "Trỏ một cái vào thư mục" | Lặp lại danh từ hoặc lược bỏ: "Hãy thêm dự án ở đó", "Tải một model trong…" |
| "bề mặt" (surface) | 4 ngoài T4 | `auto.App.03a14f6b5b` (L588), L3318, L4337, L7962 | "màn hình", "khu vực", "phần giao diện" tùy ngữ cảnh |
| "được biết đến" (known) | 6 | L3712, L7166, L7167, L7171, L14887 | "gần nhất", "Orca không còn nhận ra máy chủ…", "Chưa có workspace nào trên máy này" |
| Câu bị động "được … bởi" | 60 | `accounts.remoteScopeAccountsAddHere` (L252), `AutomationDetail.createdBy` (L2209) "Được tạo bởi" | Chủ động khi tự nhiên hơn: "Tạo bởi", "Do {{value0}} quản lý" |
| Câu mở đầu bằng "Việc …" | 64 | `app.saving.delayedDescription` (L567), `auto.components.GitHubItemDialog.5932578f51` (L736) "Việc merge yêu cầu…" | Bỏ "Việc": "Cần đăng ký repo cục bộ để merge" |

### 2.2. Chuỗi giữ nguyên tiếng Anh: hợp lệ và chưa hợp lệ

Có **1.237** chuỗi giống hệt tiếng Anh. Sau khi lọc, phần lớn là hợp lệ và **không phải lỗi**:

- Tên sản phẩm/agent (Claude, Codex, Cursor, Kiro, Hermes…), ngôn ngữ lập trình (Python, Rust…), phím (Esc, Enter, Tab), `Git`, `Markdown`, `Jira`, `Linear`.
- Động từ Git giữ tiếng Anh có chủ đích (Commit, Push, Pull, Fetch, Stage, Unstage, Rebase, Diff): đúng thói quen lập trình viên Việt.
- Từ khóa tìm kiếm Settings (`*.search.*`) giữ tiếng Anh giúp người dùng gõ từ khóa tiếng Anh vẫn tìm được.

Các chuỗi **nên dịch** (🟡):

| Key (dòng) | Hiện tại | Đề xuất |
|---|---|---|
| `settings.appearance.worktreeCardStyle.minimal` (L27653) | Minimal | Tối giản (chỗ khác đã dịch "Tối thiểu" cho cùng chữ) |
| `auto.components.mobile.DesktopPairingNotificationToast.okay` (L5539) | Okay | OK |
| `auto.components.TaskPage.issueFilterPreset` (L1751) | Preset | Bộ lọc mẫu (hoặc giữ "Preset" nếu chủ động chọn, khi đó thêm vào `keep-english.json`) |
| `auto.components.settings.EphemeralVmsPane.recipes` (L8437), `…SourceControlActionRepoOverrideNote.recipe` (L9824) | Recipe | Công thức (hoặc giữ, như trên) |

### 2.3. Điểm tốt

- Xưng hô "bạn" nhất quán (1.137 chuỗi), không có "quý vị", rất ít "vui lòng" (11).
- Thuật ngữ AI/Git giữ tiếng Anh hợp lý: agent, worktree, commit, prompt, pull request, token.
- Không thêm dấu chấm cuối vào nhãn ngắn (0 trường hợp).
- `forbidden-terms.json` chặn đúng các lỗi dịch máy hay gặp ("tác nhân", "chi nhánh", "cam kết", "hái anh đào").

---

## 3. Độ bao phủ translation keys

### 3.1. Thống kê

| Chỉ số | Giá trị | Nguồn |
|---|---|---|
| Key trong `reference/orca.json` (Orca `main`, đã bỏ key protected) | 24.694 | `make validate` |
| Key đã dịch trong `locales/vi-VN.json` | 24.694 (100%) | `make validate` |
| Key thừa (không có trong reference) | 0 | `make validate` |
| Placeholder / inline code / URL / thẻ HTML lệch | 0 | `make validate` |
| Key trong release `v1.4.304` | 24.491 | sync thử với `REF=v1.4.304` |
| **Key của `v1.4.304` chưa dịch** | **6** | như trên |
| **Key của `v1.4.304` có tiếng Anh khác với bản đã dịch** | **4** | như trên |
| Key có trong repo nhưng không có trong `v1.4.304` (lấy từ `main`) | 209 | như trên |
| Chuỗi giống hệt tiếng Anh | 1.237 (đa số hợp lệ, xem 2.2) | phân tích |

### 3.2. Key thiếu so với Orca 1.4.304 (🔴 Must Fix)

Người dùng Orca 1.4.304 sẽ thấy các chuỗi này bằng tiếng Anh:

| Key | Tiếng Anh (v1.4.304) | Đề xuất |
|---|---|---|
| `auto.components.settings.MobilePane.cb9067c1c1` | WebSocket transport is not running | Kênh truyền WebSocket chưa chạy |
| `auto.components.mobile.MobilePage.b353e18de1` | WebSocket transport is not running | Kênh truyền WebSocket chưa chạy |
| `components.native-chat.harnessSwitch.updateHostToSwitch` | Update Orca on {{host}} to switch to {{agent}} | Cập nhật Orca trên {{host}} để chuyển sang {{agent}} |
| `bots.toolApp.keyMissing` | Saved key is missing | Không tìm thấy khóa đã lưu |
| `perfNotices.disk.description` | Find workspaces you no longer need in Settings > Workspace Cleanup. | Tìm các workspace không còn cần trong Cài đặt > Dọn dẹp workspace. *(đối chiếu tên mục Settings đang dùng trong `vi-VN.json`)* |
| `perfNotices.disk.reviewOld` | Review old workspaces | Xem lại workspace cũ |

> Lưu ý: các key này có trong release nhưng đã bị xóa khỏi `main`, nên `make validate` (đang so với `main`) không báo. Nếu chuyển reference sang tag release (đề xuất S1), validator sẽ báo đúng 6 key này.

### 3.3. Key có tiếng Anh khác giữa `main` và `v1.4.304` (🔴 Must Fix)

| Key (dòng) | Tiếng Anh `main` (đã dịch theo) | Tiếng Anh `v1.4.304` | Bản dịch hiện tại |
|---|---|---|---|
| `settings.bots.permissionsDescription` (L27804) | Applies to new chats and existing Home Chats. | The starting permission for new sessions. Anything beyond it asks in the session. | Áp dụng cho chat mới và Home Chat hiện có. |
| `wslDriveRuntimeAsk.global.title` (L30869) | Run new Windows-drive projects on Windows | Make Windows the default runtime | Chạy dự án mới trên ổ Windows trên Windows |
| `wslDriveRuntimeAsk.global.why` (L30870) | New projects you add on a Windows drive (like C:\\) … | New projects run in WSL by default. Orca is ending support for running agents in WSL for projects on Windows drives, … | (hỏng ký tự `\`, xem T1) |
| `bots.sharingPage.copyLink` (L21421) | Share a copy | Copy link | Chia sẻ bản sao |

Hướng xử lý: quyết định reference theo nguồn nào (S1), rồi dịch theo tiếng Anh của nguồn đó. Không thể xác minh trong review này **phiên bản nào mới hơn**: tiếng Anh trên `main` có thể là bản cũ chưa được merge ngược hoặc bản mới hơn release.

### 3.4. Cấu trúc file

- JSON lồng nhau hợp lệ, thụt 2 dấu cách, không có key trùng, không có key rỗng hoặc chứa dấu chấm (validator kiểm tra).
- Plural (`_one`, `_other`) được dịch đầy đủ.
- Chuỗi có HTML/thẻ tùy biến (`<tokenEnv>`, `<b>`) và Markdown inline code giữ nguyên.

---

## 4. Tính nhất quán của thuật ngữ và glossary đề xuất

### 4.1. Không nhất quán đã đo được

| Khái niệm | Các biến thể đang dùng (số chuỗi) | Đề xuất chuẩn | Mức |
|---|---|---|---|
| Kiểu bỏ dấu `oa/oe/uy` | `hóa` 1.004 · `hoá` 370; `Hủy` 280 · `Huỷ` 4 (L18278, L18279, L21748, L21937) | Kiểu cũ (`hóa`, `hủy`, `xóa`): đang chiếm đa số, phổ biến trong phần mềm Việt | 🟡 |
| Repository | `kho mã` 175 · `repo` 59 · `kho lưu trữ` 56 · `repository` 1 | `repo` cho nhãn ngắn và văn bản thường (thói quen dev Việt), `kho mã` khi cần câu trang trọng. Bỏ `kho lưu trữ` (dễ nhầm với storage) | 🟡 |
| File | `tệp` 615 · `tập tin` 94 · `file` 27 | `tệp` | 🟡 |
| Rate limit | `giới hạn tốc độ` ~20 · `giới hạn tỷ lệ` 5 · `giới hạn tần suất` 1 | `giới hạn tốc độ` | 🔴 với "giới hạn tỷ lệ" (sai nghĩa) |
| Failed | `không thành công` 202 · `thất bại` 106 | Tiêu đề lỗi: `… không thành công`; trạng thái ngắn: `Lỗi` | 🟢 |
| Got it | `Hiểu rồi` 12 · `Đã hiểu` 2 | `Đã hiểu` | 🟢 |
| Not now | `Để sau` 9 · `Không bây giờ` 2 | `Để sau` | 🟡 ("Không bây giờ" là dịch từng chữ) |
| Remove | `Gỡ bỏ` 22 · `Gỡ` 2 · `Xóa`/`xóa` 3 | `Gỡ` cho bỏ khỏi danh sách, `Xóa` khi dữ liệu bị xóa thật. Cần kiểm tra ngữ cảnh từng chuỗi | 🟡 |
| No matches | `Không có kết quả phù hợp` 8 · `Không có kết quả khớp` 2 | `Không có kết quả` (ngắn, xem mục 5) | 🟢 |
| Review | `Xem lại` 15 · `Xem xét` 1 · `đánh giá` 1 | `Xem lại`; PR review: `review` hoặc `đánh giá code` | 🟢 |
| Chat UI | `Giao diện người dùng trò chuyện` | `giao diện chat` | 🟡 |

Tổng cộng có **115** chuỗi tiếng Anh ngắn (< 25 ký tự) được dịch thành hơn một cách khác nhau.

### 4.2. Glossary đề xuất

Nguyên tắc: giữ tiếng Anh khi cộng đồng dev Việt dùng tiếng Anh hằng ngày **và** bản dịch tiếng Việt gây mơ hồ; dịch khi có từ Việt tự nhiên, ngắn và không nhầm nghĩa.

| Tiếng Anh | Dùng | Không dùng | Ghi chú |
|---|---|---|---|
| AI | AI | trí tuệ nhân tạo | |
| Agent / Subagent | agent / subagent | tác nhân, đặc vụ | Đã có trong keep-english |
| Chat (danh từ, tính năng) | chat / cuộc trò chuyện | | "Trò chuyện" cho nhãn tab; "chat" trong cụm kỹ thuật ("giao diện chat", "Home Chat") |
| Model | model | mô hình, người mẫu | Đang dùng 146 lần; nên thêm vào `keep-english.json` |
| Prompt | prompt | lời nhắc | Đã có |
| Context (LLM) | ngữ cảnh | context | Đang nhất quán (59/1) |
| Context window | cửa sổ ngữ cảnh | | |
| Token | token | mã thông báo | Đã có; sửa T10 |
| Tool (agent tool) | tool / công cụ | | "công cụ" cho văn bản chung; tên tính năng MCP tool giữ "tool" |
| Skill, Hook, Plugin, Artifact | giữ nguyên | kỹ năng, móc | Đã có |
| Git, Branch | Git, nhánh | chi nhánh | Đang nhất quán |
| Commit, Merge, Rebase, Cherry-pick, Push, Pull, Fetch, Stage | giữ nguyên | cam kết, hợp nhất, đẩy, kéo | `merge` đã dùng 179 lần vs `hợp nhất` 13: thống nhất `merge` |
| Repository | repo / kho mã | kho lưu trữ | Xem 4.1 |
| Worktree | worktree | cây công trình | Đã có |
| Pull request / Merge request | giữ nguyên | yêu cầu kéo | Đã có |
| Issue | issue | vấn đề, số phát hành | Đã có |
| SSH, Terminal, Shell | giữ nguyên | đầu cuối, vỏ | `terminal` đã có |
| Environment / Environment variable | môi trường / biến môi trường | | |
| Runtime | runtime | thời gian chạy | Đã có |
| Settings | Cài đặt | Thiết lập (cho tên màn hình) | Tên màn hình Settings: "Cài đặt". Khi trỏ đến đường dẫn menu trong tiếng Anh như `Settings → Agents` thì giữ đúng như UI hiển thị (UI đã là tiếng Việt nên nên ghi `Cài đặt → Agent`; xem 5.3) |
| Preferences | Tùy chọn | | |
| Configuration / Configure | cấu hình | | |
| Set up | thiết lập | | |
| Workspace | không gian làm việc / workspace | | Hiện tại 874 vs 31. Cân nhắc chuyển sang `workspace` cho nhãn ngắn vì "không gian làm việc" dài 19 ký tự (xem mục 5) |
| Project | dự án | | |
| Session | phiên | buổi học | Đang nhất quán |
| Host | máy chủ / host | | 1.163 vs 308. Dùng "máy chủ" cho server, "host" khi chỉ máy SSH/WSL đích trong cụm kỹ thuật |
| API, API key | API, khóa API | | |
| Authentication / Sign in | xác thực / đăng nhập | | |
| Permission | quyền | | |
| Rate limit | giới hạn tốc độ | giới hạn tỷ lệ | Thêm "giới hạn tỷ lệ" vào `forbidden-terms.json` |
| Probe | kiểm tra / dò | đầu dò | |
| Surface (động từ) | hiển thị | bề mặt | |
| Clipboard | bộ nhớ tạm / bảng nhớ tạm | | Hiện có cả hai; chọn "bộ nhớ tạm" |
| DevTools | DevTools | Công cụ dành cho nhà phát triển | Tên tính năng của Chromium |

---

## 5. Trải nghiệm người dùng (UX Localization)

### 5.1. Nguy cơ tràn chữ ở nhãn ngắn (🟡)

**63** nhãn tiếng Anh ≤ 14 ký tự dài ra ≥ 2,2 lần khi dịch (không tính từ khóa tìm kiếm). Các trường hợp đáng sửa nhất:

| Key (dòng) | EN | Hiện tại | Đề xuất |
|---|---|---|---|
| `auto.components.browser.pane.BrowserPane.devToolsClose` (L2883) | Close DevTools | Đóng Công cụ dành cho nhà phát triển | Đóng DevTools |
| `settings.chat.launch.off` (L28120) | Chat UI is off | Giao diện người dùng trò chuyện đang tắt | Giao diện chat đang tắt |
| `components.onboarding.agentStep.chatAgents` (L24511) | Chat UI agents | Agent giao diện người dùng trò chuyện | Agent dùng giao diện chat |
| `auto.components.TaskPage.cfaadb6b22` (L1677) | No lead | Không có người phụ trách | Chưa có người phụ trách *(giữ, nếu UI đủ chỗ)* |
| `auto.components.right.sidebar.SourceControl.ea7287d84f` (L6685) | both added | cả hai đều được thêm vào | cả hai đã thêm |
| `…*.noMatches` (8 chuỗi) | No matches | Không có kết quả phù hợp | Không có kết quả |
| `components.native-chat.slackMirror.shortDm` | Slack DM | Tin nhắn riêng trên Slack | DM Slack |

**Không thể xác minh** việc tràn chữ thực tế vì review này không mở giao diện Orca. Cần chụp màn hình các khu vực: thanh trạng thái, sidebar, nút trong dialog, tab Settings (đề xuất N3).

### 5.2. Văn phong

- Nút và menu nhìn chung ngắn, không có dấu chấm cuối. Tốt.
- Thông báo lỗi đa số rõ ràng ("Không thể…", "Hãy thử lại…"). Lỗi mang tính dịch máy tập trung ở các chuỗi dài, mô tả tính năng (mục 2.1).
- "Hãy" xuất hiện 745 lần. Không sai, nhưng với hướng dẫn ngắn trong tooltip có thể bỏ để câu gọn hơn ("Chọn agent…" thay vì "Hãy chọn agent…").

### 5.3. Đường dẫn menu trong câu (🟡)

4 chuỗi trỏ người dùng đến màn hình bằng tên tiếng Anh, trong khi UI hiển thị tiếng Việt:

| Key (dòng) | Bản dịch hiện tại |
|---|---|
| `auto.components.settings.ProjectWindowsRuntimeSetting.followsGlobalDefault` (L9147) | …theo mặc định trong Settings > Project Runtime. |
| `components.native-chat.failureWords.antigravityApiKeyUnreadable` (L23139) | …Lưu lại tại Settings → Accounts → Antigravity. |
| `components.native-chat.failureWords.antigravityApiKeyMissing` (L23140) | …Thêm khóa tại Settings → Accounts → Antigravity. |
| `components.settings.orcaAccount.server.wslNotConnected` (L24798) | …trong Settings → Remote Orca servers… |

Trong khi đó `auto.components.dictation.DictationController.noModel` (L3378) đã viết "Cài đặt > Giọng nói". Người dùng sẽ không tìm thấy mục "Settings" trên giao diện đã Việt hóa. (`scripts/translate-missing.mjs` cũng chứa dạng "Từ Settings → Agents", nên lỗi này có thể quay lại nếu script bị chạy lại.)
**Đề xuất:** luôn dùng nhãn tiếng Việt thực tế của màn hình đích ("Cài đặt → Agent"), và kiểm tra bằng cách tìm nhãn đó trong `vi-VN.json`.

### 5.4. Câu cụt nghĩa ở lựa chọn hệ thống

`wslDriveRuntimeAsk.global.title` (L30869) "Chạy dự án mới trên ổ Windows trên Windows" lặp "trên Windows" khó hiểu. Theo tiếng Anh mới (v1.4.304): **"Đặt Windows làm runtime mặc định"**.

---

## 6. Cơ chế đồng bộ và tự động hóa

### 6.1. Luồng hiện tại

```
check-orca.yml (cron 02:00 UTC)
  └─ sync-reference.mjs <tag mới nhất>  → todo.json → mở/cập nhật issue → Telegram (chỉ khi issue mới)
Người duy trì:
  make sync (mặc định REF=main) → dịch → make validate → bump version → make release
release.yml (khi push tag)
  └─ validate + zip → GitHub release → đóng issue có version ≤ reference.version → Telegram
```

Điểm mạnh:

- Chỉ báo cáo, không tự commit hay release: tránh ghi đè bản dịch.
- `todo.changed` giữ `old`/`new`/`vi` giúp sửa bản dịch lỗi thời có căn cứ.
- Release kiểm tra tag khớp `version` trong manifest; `make release` chặn tag trùng và cây làm việc bẩn.
- Validator so placeholder theo tập, cho phép đổi thứ tự (đúng với tiếng Việt).

### 6.2. Vấn đề

| # | Mức | Vấn đề | Bằng chứng | Tác động |
|---|---|---|---|---|
| S1 | 🔴 | **Reference lấy từ `main` nhưng gắn nhãn release.** `sync-reference.mjs` mặc định `gitRef = 'main'` (L8), Makefile `REF ?= main`, nhưng `version` lấy từ API release mới nhất (L46). | `reference/orca.json` có `"source": "stablyai/orca@main …"` và `"version": "1.4.304"`. Sync thử với `v1.4.304`: 6 thiếu, 4 khác, 209 thừa | Người dùng 1.4.304 thấy chuỗi tiếng Anh; 4 bản dịch không khớp câu gốc đang hiển thị |
| S2 | 🔴 | **Vòng lặp issue.** `release.yml` đóng issue chỉ dựa vào so sánh số phiên bản với `reference.version`, còn `check-orca.yml` so với tag. | Issue #4 "Orca 1.4.304" đã đóng lúc 02:52Z ngày 2026-12-11, nhưng diff theo tag vẫn còn 6+4 ⇒ lần chạy kế tiếp sẽ tạo issue mới cùng tên | Issue + Telegram lặp lại mỗi lần release, giảm độ tin cậy của cảnh báo |
| S3 | 🟡 | **Đổi tên key làm mất bản dịch.** `prune()` xóa bản dịch của key không còn tồn tại; key mới xuất hiện ở `missing` mà không gợi ý gì. | `sync-reference.mjs` L55–62 | Phải dịch lại chuỗi đã có bản dịch tốt khi Orca chỉ đổi tên key (Orca sinh key dạng hash `auto.*.<hash>`, nên đổi chữ là đổi key) |
| S4 | 🟡 | **`todo.changed` chỉ sống một lần sync.** `todo.json` bị gitignore; chạy `make sync` lần hai trước khi dịch sẽ ghi đè `oldRef`, danh sách `changed` biến mất. | `sync-reference.mjs` L47, L70–74 | Bản dịch lỗi thời có thể không được phát hiện. Có thể khôi phục bằng `git diff reference/orca.json`, nhưng tài liệu chưa nói |
| S5 | 🟡 | **Validator có điểm mù.** (a) Không so số ký tự `\` (T1). (b) Regex keep-english khớp cả trong thẻ/placeholder (T10: `tokenEnv`). (c) Không phát hiện chuỗi để nguyên tiếng Anh (T9). (d) Không tự tìm policy của Orca trên macOS (chỉ `ORCA_RESOURCES` hoặc `LOCALAPPDATA`). | `scripts/validate.mjs` L37, L58 | Lỗi như T1, T9, T10 lọt qua CI |
| S6 | 🟡 | **Script một lần còn trong repo.** `scripts/translate-missing.mjs` (561 dòng) chứa bản dịch hard-code cho đợt 1.2.0, ghi đè `locales/vi-VN.json`. Không tài liệu nào nhắc đến. | `git log` chỉ có commit `ac7f730` | Chạy nhầm sẽ ghi đè bản dịch đã sửa; gây hiểu nhầm cho contributor |
| S7 | 🟢 | **`engines.orca` luôn bị nâng lên release mới nhất.** | Orca cài trên máy review là 1.4.302 < `>=1.4.304` | Người dùng chưa cập nhật Orca không nhận được bản sửa dịch. Đây là lựa chọn chính sách, không phải lỗi; cần ghi rõ trong README |
| S8 | 🟢 | Release notes GitHub dùng `--generate-notes` thay vì nội dung `CHANGELOG.md`. | `release.yml` | Trang release không có mô tả thay đổi bản dịch |

---

## 7. Documentation và Repository

| # | Mức | Vấn đề | Vị trí | Đề xuất |
|---|---|---|---|---|
| D1 | 🟡 | README và AGENTS.md hướng dẫn `make sync` với mặc định `main`, trái với workflow hằng ngày dùng tag | `README.md` L45, L70; `AGENTS.md` mục Commands | Sau khi sửa S1: ghi "mặc định là release mới nhất; `REF=main` để xem trước" |
| D2 | 🟡 | Mục *Contributing* chỉ có một câu, không hướng dẫn gửi PR, chạy `make validate`, quy tắc thuật ngữ | `README.md` L156–158 | Thêm 5–6 bước: fork → sửa `locales/vi-VN.json` → `make validate` → commit theo Conventional Commits → PR. Trỏ tới glossary |
| D3 | 🟡 | Chưa có glossary dành cho người đọc. `keep-english.json`/`forbidden-terms.json` là máy đọc, không giải thích lựa chọn (ví dụ vì sao `merge` giữ nguyên) | — | Thêm mục *Glossary* vào README (hoặc file riêng) dựa trên mục 4.2 |
| D4 | 🟡 | Mục *Coverage* chưa nói rằng chuỗi lấy từ `main` có thể chưa có trong bản release | `README.md` L29–35 | Cập nhật sau khi quyết định S1 |
| D5 | 🟢 | Mô tả marketplace (`orca-plugin.json` `description`) dài, có emoji và lời kêu gọi star | `orca-plugin.json` | Giữ được, nhưng nên để câu đầu tiên tự đủ nghĩa vì danh sách plugin thường cắt mô tả. Không kiểm chứng được độ dài hiển thị trên orca.dev |
| D6 | 🟢 | Cover alt và dòng đầu README trộn Anh–Việt ("Orca chuẩn giọng Việt: work in Vietnamese…") | `README.md` L1 | Có chủ đích về thương hiệu; không cần sửa |
| D7 | 🟢 | `scripts/translate-missing.mjs` không được nhắc trong bảng Layout | `AGENTS.md` | Xóa script (S6) thay vì ghi tài liệu |

Điểm tốt: README tiếng Anh và tiếng Việt cùng cấu trúc (khớp từng heading), có hướng dẫn xử lý release lỗi, CHANGELOG có ngày và ghi rõ số chuỗi, LICENSE MIT khớp tác giả trong manifest, `.gitignore` loại `dist/`, `*.zip`, `todo.json`.

---

## 8. Danh sách vấn đề theo mức độ ưu tiên

### 🔴 Must Fix

| ID | Vấn đề | Vị trí |
|---|---|---|
| T1 | `C:\` hiển thị thành 10 dấu `\` | `wslDriveRuntimeAsk.global.why` L30870 |
| T2–T8 | 7 bản dịch sai nghĩa/vô nghĩa | Mục 2.1 |
| T9 | Chuỗi chưa dịch | `sourceControl.multiRepo.batchCommitPlaceholder` L29777 |
| T10 | "mã thông báo" thay cho `token` | `settings.integrations.gitea.tokenNeedsServerUrlMessage` L28971 |
| C1 | 6 key của Orca 1.4.304 chưa dịch | Mục 3.2 |
| C2 | 4 key dịch theo câu gốc khác với bản release | Mục 3.3 |
| S1 | Reference lấy từ `main` nhưng gắn version release | `scripts/sync-reference.mjs` L8, `Makefile` `REF ?= main` |
| S2 | Issue bị đóng rồi mở lại sau mỗi release | `.github/workflows/release.yml`, `check-orca.yml` |

### 🟡 Should Improve

| ID | Vấn đề | Vị trí |
|---|---|---|
| Q1 | Cụm dịch máy: "giới hạn tỷ lệ", "một cái", "bề mặt", "được biết đến", bị động, "Việc …" | Mục 2.1 (bảng thứ hai) |
| Q2 | Chuỗi nên dịch nhưng còn tiếng Anh (Minimal, Okay, …) | Mục 2.2 |
| G1 | `hóa`/`hoá`, `Hủy`/`Huỷ` | Mục 4.1 |
| G2 | `kho mã`/`kho lưu trữ`/`repo`; `tệp`/`tập tin`/`file`; `Để sau`/`Không bây giờ`; `Remove` | Mục 4.1 |
| U1 | Nhãn ngắn dài gấp 2–3 lần | Mục 5.1 |
| U2 | Đường dẫn menu viết bằng tiếng Anh ("Settings → Agents") | Mục 5.3 |
| S3 | Đổi tên key làm mất bản dịch | `sync-reference.mjs` L55–62 |
| S4 | `todo.changed` mất sau lần sync thứ hai | `sync-reference.mjs` |
| S5 | Điểm mù của validator | `validate.mjs` |
| S6 | Script một lần `translate-missing.mjs` | `scripts/` |
| D1–D4 | Tài liệu sync, contributing, glossary, coverage | Mục 7 |

### 🟢 Nice to Have

| ID | Vấn đề |
|---|---|
| S7 | Chính sách `engines.orca` |
| S8 | Release notes từ CHANGELOG |
| D5–D7 | Mô tả marketplace, alt text, tài liệu script |
| N1 | Văn phong: bớt "Hãy", "của bạn" lặp (24 chuỗi có "của bạn" hai lần) |
| N2 | Gợi ý bản dịch từ chuỗi tiếng Anh giống hệt đã dịch |
| N3 | Bộ ảnh chụp màn hình QA cho các khu vực hẹp |

---

## 9. Đề xuất cải thiện và phương án thực hiện

Tất cả đề xuất giữ mô hình *content only*, không thêm runtime, không thêm dependency.

**S1 — Lấy reference từ tag release.**
Trong `sync-reference.mjs`, khi không truyền ref thì dùng `release.tag_name` (đã lấy sẵn ở L46) thay vì `'main'`; đổi Makefile thành `REF ?=` (rỗng) và chỉ truyền đối số khi có. Ghi `source` theo tag thật. `REF=main` vẫn dùng được để dịch trước. Sau khi đổi: chạy `make sync`, dịch 6 key ở 3.2, cập nhật 4 key ở 3.3, release patch.

**S2 — Đóng issue dựa vào nội dung, không chỉ phiên bản.**
Khi S1 xong, reference và workflow cùng dùng tag nên điều kiện "validate pass" đồng nghĩa "đủ key của tag", vòng lặp tự hết. Thêm một dòng kiểm tra trong `release.yml`: chỉ đóng issue khi `reference.source` chứa đúng tag của issue.

**S3 — Giữ bản dịch khi Orca đổi key.**
Trong `sync-reference.mjs`, trước khi prune: lập bảng `englishText → vi` từ các key sắp bị xóa và các key đang có. Với mỗi key `missing` có tiếng Anh trùng, ghi vào `todo.suggested[key] = vi` (không tự ghi vào locale, để người dịch xác nhận). Khoảng 10 dòng.

**S4 — Không để mất `changed`.**
Cách rẻ nhất: ghi chú trong README/AGENTS.md "nếu đã sync rồi, xem `git diff reference/orca.json` để biết câu gốc đổi". Hoặc khi `todo.json` đã có thì gộp `changed` cũ vào thay vì ghi đè.

**S5 — Bịt điểm mù validator** (mỗi mục vài dòng trong `validate.mjs`):
- So số ký tự `\` giữa nguồn và bản dịch.
- Trước khi kiểm tra keep-english, xóa thẻ `<…>` và placeholder khỏi chuỗi bản dịch.
- Cảnh báo (không chặn) khi bản dịch giống hệt tiếng Anh, có ≥ 3 từ thường và không nằm trong danh sách cho phép.
- Tự tìm `/Applications/Orca.app/Contents/Resources` trên macOS (đã xác minh đường dẫn tồn tại và policy pass).
- Thêm `"giới hạn tỷ lệ": "giới hạn tốc độ"`, `"mã thông báo": "token"`, `"máng xối": "lề"`, `"đầu dò": "kiểm tra"`, `"Huỷ": "Hủy"` vào `forbidden-terms.json`; thêm `model` vào `keep-english.json` (cần chạy validate trước để xem có chuỗi nào vi phạm).

**S6 — Xóa `scripts/translate-missing.mjs`.** Bản dịch đã nằm trong `vi-VN.json`; quy trình mới đã ghi trong AGENTS.md (file JSON phẳng tạm + merge).

**G1/G2 — Chuẩn hóa chính tả, thuật ngữ.** Viết một lần, chạy một lần (script tạm, không commit), rà diff bằng mắt:
- `oá→óa`, `oà→òa`, `uỷ→ủy`… theo bảng chuẩn (chỉ trong giá trị, không đụng key).
- `kho lưu trữ` → `repo`/`kho mã` theo ngữ cảnh; `tập tin` → `tệp`.
- Sau đó thêm các dạng bị loại vào `forbidden-terms.json` để không tái phát.

**U1/U2/Q1 — Sửa văn phong theo đợt.** Lọc bằng các mẫu ở mục 2.1 và 5.1, sửa theo glossary mục 4.2, mỗi đợt một commit `fix(locale): …`.

**D1–D4 — Tài liệu.** Cập nhật README và README.vi.md cùng lúc (giữ cấu trúc song song).

---

## 10. Kế hoạch hành động

| Thứ tự | Việc | ID | Công sức ước tính | Ra phiên bản |
|---|---|---|---|---|
| 1 | Sửa T1–T10 (10 chuỗi) | T1–T10 | 30 phút | `1.4.1` |
| 2 | Chuyển reference sang tag, dịch 6 key thiếu + 4 key đổi | S1, C1, C2 | 1 giờ | `1.4.1` |
| 3 | Kiểm chứng vòng lặp issue đã hết (chạy `gh workflow run check-orca.yml` sau release) | S2 | 15 phút | — |
| 4 | Bịt điểm mù validator + bổ sung forbidden/keep-english | S5 | 1 giờ | `1.4.2` |
| 5 | Chuẩn hóa `hóa`/`Hủy`, `kho lưu trữ`, `tập tin`, "giới hạn tỷ lệ" | G1, G2, Q1 | 2–3 giờ | `1.5.0` |
| 6 | Rút gọn nhãn dài, sửa đường dẫn menu tiếng Anh | U1, U2, Q2 | 2 giờ | `1.5.0` |
| 7 | Gợi ý bản dịch khi đổi key; giữ `changed` | S3, S4 | 1 giờ | không cần release |
| 8 | Xóa `translate-missing.mjs`; cập nhật README/AGENTS.md, thêm glossary, mở rộng Contributing | S6, D1–D4 | 1–2 giờ | `1.5.0` |
| 9 | QA giao diện thực tế bằng ảnh chụp | N3 | 2 giờ | — |
| 10 | Nice to have: release notes từ CHANGELOG, văn phong | S8, N1, N2 | tùy | — |

---

## 11. Kết luận

| Tiêu chí | Đánh giá | Ghi chú |
|---|---|---|
| Chất lượng bản dịch | **7/10** | Đa số đúng và dễ đọc. Khoảng 10 chuỗi sai nghĩa rõ ràng và vài chục chuỗi văn phong dịch máy |
| Mức độ hoàn thiện | **9/10** | 100% key của `main`; thiếu 6 key và lệch 4 key so với release 1.4.304 |
| Nhất quán thuật ngữ | **7/10** | Thuật ngữ cốt lõi (agent, commit, worktree, nhánh, phiên) rất ổn; chính tả và từ đồng nghĩa (repo, tệp, hủy) chưa thống nhất |
| Độ tin cậy cơ chế đồng bộ | **6/10** | Thiết kế an toàn (không tự ghi đè), nhưng lệch nguồn `main`/tag gây báo thiếu sót sai và vòng lặp issue |
| Khả năng duy trì | **8/10** | Tooling gọn, validator mạnh, tài liệu kỹ. Cần bịt điểm mù validator và giữ bản dịch khi đổi key |

**Tổng thể:** plugin đã dùng được hằng ngày, nền tảng kỹ thuật vững. Để đạt mức "tự nhiên, chính xác, nhất quán", cần một đợt sửa nghĩa nhỏ và một đợt chuẩn hóa thuật ngữ, quan trọng hơn là đưa nguồn reference về đúng bản release để cảnh báo hằng ngày đáng tin.

### 5 cải tiến giá trị nhất (theo thứ tự)

1. **Sửa 10 chuỗi sai (T1–T10).** Người dùng đang đọc thấy lỗi này ngay; chi phí thấp nhất, tác động trực tiếp nhất. T1 còn là lỗi hiển thị nhìn thấy được.
2. **Lấy reference từ tag release (S1) và dịch 6+4 key.** Sửa nguồn gốc của cả thiếu bản dịch lẫn vòng lặp issue (S2); không làm việc này thì mọi cảnh báo tự động về sau đều sai lệch.
3. **Bịt điểm mù validator (S5).** Ngăn T1, T9, T10 tái diễn ở mọi đợt dịch sau mà không tốn công review thủ công.
4. **Chuẩn hóa chính tả và thuật ngữ, rồi khóa lại bằng `forbidden-terms.json` (G1, G2, Q1).** Tạo cảm giác "một người dịch" xuyên suốt; khóa lại để không trôi về sau.
5. **Gợi ý bản dịch khi Orca đổi key (S3).** Orca dùng key dạng hash, đổi chữ là đổi key; đây là nguồn công sức bảo trì lặp lại lớn nhất về lâu dài.

---

## Re-review — 2026-12-11 (thay đổi chưa commit sau `62c983b`)

`make validate`: 0 lỗi, 24.491 / 24.491 key, reference lấy từ `stablyai/orca@v1.4.304`, policy Orca trên máy: passed, 66 cảnh báo.

### Đã xử lý

| ID | Trạng thái |
|---|---|
| T1–T10 | ✅ Đã sửa cả 10 chuỗi; nội dung mới đúng nghĩa |
| C1, C2 | ✅ 6 key thiếu đã dịch, 4 key đổi đã cập nhật theo v1.4.304 |
| S1, S2 | ✅ `sync-reference.mjs` mặc định dùng tag release; `Makefile` `REF ?=`; reference ghi đúng tag |
| S3 | ✅ `todo.suggested` gợi ý bản dịch khi key bị đổi tên |
| S5 | ✅ Đếm `\`, bỏ placeholder khỏi kiểm tra thuật ngữ, cảnh báo chuỗi giống tiếng Anh, tự tìm Orca trên macOS, mở rộng forbidden/keep-english |
| S6 | ✅ Đã xóa `translate-missing.mjs` |
| S8 | ✅ Release notes lấy từ `CHANGELOG.md` |
| Q1, G2 | ✅ "giới hạn tỷ lệ", "một cái", "bề mặt", "được biết đến", "tập tin", "kho lưu trữ" còn 0 |
| D1–D4 | ✅ README (EN/VI) và AGENTS.md cập nhật, thêm Contributing và glossary |

### Vấn đề mới hoặc còn lại

| # | Mức | Vấn đề | Vị trí | Đề xuất |
|---|---|---|---|---|
| R1 | 🔴 | **Thay thế hàng loạt `oá→óa` làm hỏng chữ "thoát" thành "thóat"/"Thóat" ở 78 chuỗi.** Quy tắc bỏ dấu kiểu cũ chỉ áp dụng khi `oa/oe/uy` **không có phụ âm cuối**; "thoát" có phụ âm `t` nên dấu luôn nằm trên `a` | Ví dụ `auto.components.Terminal.quitSnapshotSaveFailed` (L1816), `auto.components.settings.Settings.acc7bbdefd` (L9682), `auto.components.skills.SkillsSelectionHeader.exit` (L14981) | Thay `thóat→thoát`, `Thóat→Thoát`; thêm `"thóat": "thoát"` vào `forbidden-terms.json` (regex không phân biệt hoa thường nên bắt cả hai) |
| R2 | 🟡 | `stripLiterals` xóa **cả nội dung giữa thẻ** (`<x>…</x>`), không chỉ thẻ. 44 chuỗi nguồn có chữ cần dịch bên trong thẻ, ví dụ `settings.agents.permissionsAutoDescription` "`<agents>Supported agents</agents>` approve…", nên kiểm tra keep-english/forbidden bỏ qua phần đó | `scripts/validate.mjs` (hàm `stripLiterals`) | Bỏ `.replace(/<[^>]*>[\s\S]*?<\/[^>]*>/g, '')`; chỉ xóa thẻ và placeholder là đủ để sửa T10 |
| R3 | 🟡 | Kiểu dấu mới vẫn còn: `xoá`, `tuỳ`, `minh hoạ`, `Quý` (đúng, không đổi)… Forbidden chỉ chặn đúng hai từ `hoá`, `Huỷ` | Ví dụ L8193 "tuỳ chỉnh", L11223 "xoá", L21329 "Đã xoá" | Thêm `xoá`, `tuỳ`, `hoạ`, `khoá`, `thuỷ`, `uỷ` (kiểm tra từng từ không có phụ âm cuối) vào `forbidden-terms.json` |
| R4 | 🟡 | 66 cảnh báo "Untranslated" gần như toàn bộ là đúng (placeholder, lệnh, tên sản phẩm, động từ Git giữ nguyên) ⇒ cảnh báo nhiễu, dễ bị bỏ qua | `scripts/validate.mjs` | Đếm từ sau `stripLiterals` và chỉ tính từ toàn chữ cái thường; hoặc chấp nhận và thêm danh sách bỏ qua |
| R5 | 🟡 | Còn chưa sửa từ lần review trước: `settings.appearance.worktreeCardStyle.minimal` "Minimal", `…DesktopPairingNotificationToast.okay` "Okay", `…BrowserPane.devToolsClose` "Đóng Công cụ dành cho nhà phát triển", 3 chuỗi còn "Settings → …" (L9147, L23139, L23140) | `locales/vi-VN.json` | Như mục 2.2, 5.1, 5.3 |
| R6 | 🟡 | `perfNotices.disk.description` "…trong Cài đặt > Dọn dẹp." nhưng tên màn hình thật là **"Dọn dẹp không gian làm việc"** (`components.settings.workspaceCleanup.title`, L25055) | `locales/vi-VN.json` | "…trong Cài đặt > Dọn dẹp không gian làm việc." |
| R7 | 🟡 | Glossary trong README ghi `workspace` → dùng "workspace", không dùng "không gian làm việc", nhưng bản dịch đang dùng "không gian làm việc" ở 874 chuỗi, "workspace" 28. Contributor đọc glossary sẽ làm lệch thêm | `README.md`, `README.vi.md` mục glossary | Ghi đúng hiện trạng: "không gian làm việc (nhãn dài), workspace (nhãn ngắn)" |
| R8 | 🟡 | "merging" không khớp keep-english `merge` ⇒ 2 chuỗi còn "việc hợp nhất" | `auto.components.GitHubItemDialog.checkActionRequiredHint` (L807), `auto.components.PullRequestPage.checkActionRequiredHint` (L1394) | "…để bỏ chặn việc merge."; có thể thêm `"việc hợp nhất": "merge"` vào forbidden |
| R9 | 🟢 | Văn phong nhỏ: `wslDriveRuntimeAsk.global.why` "…, nên dự án mới nên chạy…" lặp "nên"; `auto.App.03a14f6b5b` "một giao diện của Orca khác" | `locales/vi-VN.json` | "…, vì vậy dự án mới nên chạy…"; "một giao diện khác của Orca" |
| R10 | 🟢 | Lỗi cũ phát hiện thêm: `auto.components.settings.ShortcutRecorderButton.1a13bb054d` "Nhấn phím tắt cho {{value0}}. Cuộc trốn thóat bị hủy bỏ." (gốc: "… Escape cancels.": "Escape" là phím Esc, không phải "trốn thoát") | L9774 | "Nhấn phím tắt cho {{value0}}. Nhấn Esc để hủy." |
| R11 | ℹ️ | Chưa bump `version` (vẫn `1.4.0`) và chưa có mục CHANGELOG mới. `release.yml` mới sẽ **fail** nếu thiếu mục CHANGELOG cho version, đây là hành vi đúng | `orca-plugin.json`, `CHANGELOG.md` | Bump `1.4.1` (hoặc `1.5.0` vì đổi nhiều thuật ngữ) và thêm mục CHANGELOG trước `make release` |

---

## Re-review lần 2 — 2026-12-11 (version `1.5.0`, chưa commit)

`make validate`: 0 lỗi, 24.491 / 24.491 key, policy Orca trên máy: passed, 3 cảnh báo (đều hợp lệ: CSS, lệnh `gh`, "Stage all & commit").

### Đã xử lý từ lần trước

R1 ("thóat": 0 chuỗi), R2 (`stripLiterals` giờ chỉ xóa thẻ), R3 (kiểu dấu mới còn 0 ngoài "Quý" đúng chính tả), R4 (cảnh báo còn 3), R6, R7, R10, R11 (bump `1.5.0` + CHANGELOG). Từ R5: DevTools, Minimal và "Settings →" đã sửa.

### Còn lại

| # | Mức | Vấn đề | Vị trí | Đề xuất |
|---|---|---|---|---|
| R12 | 🟡 | **Thêm `merging` vào `keep-english.json` buộc bản dịch chứa chữ "merging"**, tạo ra câu lai: "để bỏ chặn việc merging", "Cập nhật nhánh trước khi merging", "Đang merging stack...", "Fetch từ remote mà không merging" (10 chuỗi) | `scripts/keep-english.json`; ví dụ L807, L1394, L4943, L6407 | Bỏ `merging` khỏi keep-english; dịch bằng dạng gốc "merge" ("trước khi merge", "Đang merge stack…"). Muốn chặn "hợp nhất" thì thêm `"việc hợp nhất": "merge"` vào forbidden thay vì bắt giữ nguyên "merging" (không thêm "hợp nhất" trơn vì "Hợp nhất" là bản dịch đúng của "Unified" diff, L1412) |
| R13 | 🟡 | Forbidden `"tuỳ": "tự"`: gợi ý thay thế sai, đúng phải là "tùy". Validator sẽ in thông báo hướng người sửa viết sai | `scripts/forbidden-terms.json` | `"tuỳ": "tùy"` |
| R14 | 🟢 | Typo trong CHANGELOG: "giới hạn tỷ lệ" | `CHANGELOG.md` mục 1.5.0 | "giới hạn tỷ lệ". CHANGELOG giờ thành release notes nên typo hiện công khai |
| R15 | 🟢 | Forbidden `"giẫy": "giây"`: không có chuỗi nào (cả trước lẫn sau) chứa "giẫy"; mục thừa | `scripts/forbidden-terms.json` | Bỏ, hoặc giữ nếu có chủ đích |
| R16 | 🟢 | Chưa sửa: `…DesktopPairingNotificationToast.okay` "Okay" (L5538); `wslDriveRuntimeAsk.global.why` "nên dự án mới nên chạy" (L30643); `auto.App.03a14f6b5b` "một giao diện của Orca khác" (L586) | `locales/vi-VN.json` | "OK"; "vì vậy dự án mới nên chạy"; "một giao diện khác của Orca" |
| R17 | 🟢 | Glossary ghi "Không dùng: workspace", nhưng `perfNotices.disk.description` (L26782) mới dịch "Tìm các workspace…"; "stack" (PR stack) lúc là "stack", lúc là "ngăn xếp" | `locales/vi-VN.json` | "Tìm các không gian làm việc không còn cần…"; chọn một cách cho "stack" |

---

## Re-review lần 3 — 2026-12-11 (version `1.5.0`, chưa commit)

`make validate`: 0 lỗi, 24.491 / 24.491 key, policy Orca: passed, 3 cảnh báo hợp lệ.

**Đã xử lý:** R12 ("merging" còn 0; câu dùng "merge" tự nhiên; thêm forbidden `"việc hợp nhất"`), R13 (`"tuỳ": "tùy"`), R14 (CHANGELOG), R15 (bỏ "giẫy"), R16 phần "Okay" và "nên … nên", R17 phần "Tìm các workspace".

**Còn lại (không chặn release):**

| # | Mức | Vấn đề | Vị trí | Đề xuất |
|---|---|---|---|---|
| R18 | 🟡 | "parent" dịch thành "cha mẹ" (2 chuỗi), trong khi chỗ khác dùng "cha", "mục cha", "worktree cha" | `auto.components.right.sidebar.CreateHostedReviewComposerFields.ff81473a57` (L6300) "Tạo Ngăn xếp GitHub hoặc mở rộng ngăn xếp hiện có của cha mẹ."; `auto.components.sidebar.WorktreeParentPickerPopover.setParentForName` (L14370) "Đặt cha mẹ cho …" | "Tạo GitHub Stack hoặc mở rộng stack hiện có của mục cha."; "Đặt mục cha cho <name>{{name}}</name>". Thêm `"cha mẹ": "cha"` vào forbidden |
| R19 | 🟢 | "stack" (GitHub Stack) lúc là "stack", lúc là "ngăn xếp" (13 chuỗi), có câu trộn cả hai | Ví dụ "GitHub vẫn đang merge ngăn xếp này", "Mở rộng stack #{{value0}}", "Ngăn xếp #{{value0}}" | Chọn "stack" (tên tính năng GitHub Stack, khớp "Đang merge stack…"), thay 13 chuỗi "ngăn xếp" |
| R20 | 🟢 | Chưa sửa: "một giao diện của Orca khác" | `auto.App.03a14f6b5b` (L586) | "một giao diện khác của Orca" |

---

## Phụ lục: phương pháp và giới hạn của review

**Đã làm:**

- Đọc toàn bộ `orca-plugin.json`, `Makefile`, `scripts/*.mjs`, `scripts/*.json`, `.github/workflows/*.yml`, `CHANGELOG.md`, `README.md` (đối chiếu heading với `README.vi.md`), `.gitignore`, `LICENSE`.
- Chạy `make validate` (Node 26.3.0) và validate với policy của Orca cài trên máy (Orca CLI 1.4.302).
- Chạy `sync-reference.mjs v1.4.304` trên **bản sao của repo trong thư mục tạm** để so với release thật; repo không bị thay đổi.
- Phân tích tự động toàn bộ 24.694 chuỗi: chuỗi giống tiếng Anh, biến thể thuật ngữ, tỷ lệ độ dài, cùng câu gốc nhưng nhiều bản dịch, các mẫu dịch máy. Đọc thủ công một mẫu hệ thống ~95 chuỗi (cách đều trong file) và mọi chuỗi bị các bộ lọc gắn cờ.
- Kiểm tra lịch sử git, tag, issue và lần chạy workflow bằng `gh`.

**Chưa kiểm tra được (và lý do):**

- **Hiển thị thực tế trong Orca** (tràn chữ, cắt chữ): không mở giao diện trong phiên review này. Các nhận định ở mục 5.1 dựa trên độ dài ký tự.
- **Đọc thủ công toàn bộ 24.694 chuỗi:** không khả thi trong một lượt; chất lượng ở mục 2 dựa trên mẫu và bộ lọc, có thể còn lỗi sai nghĩa khác chưa phát hiện.
- **Trang orca.dev** (mô tả, ảnh cover hiển thị thế nào): chưa truy cập.
- **Phiên bản nào mới hơn** giữa tiếng Anh trên `main` và `v1.4.304` cho 4 key ở mục 3.3: cần xem lịch sử commit của Orca.
- **Cách Orca xử lý key thừa** (209 key từ `main` không có trong 1.4.304): validator của Orca trên máy pass, nên nhiều khả năng bị bỏ qua, nhưng chưa xác minh trên bản 1.4.304.
