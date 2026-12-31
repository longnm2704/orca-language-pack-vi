![Orca chuẩn giọng Việt: làm việc bằng tiếng Việt, code vẫn chuẩn tiếng Anh.](assets/cover.png)

[English](README.md) | **Tiếng Việt**

# Tiếng Việt cho Orca

Gói ngôn ngữ cộng đồng giúp dùng [Orca](https://github.com/stablyai/orca) bằng tiếng Việt: trò chuyện với agent, cài đặt, Git, SSH và các công việc lập trình hằng ngày.

- Yêu cầu Orca **1.4.328** trở lên.
- Chỉ chứa nội dung: không chạy mã, không yêu cầu quyền truy cập.
- Tên kỹ thuật, câu lệnh, URL và biến mẫu được giữ nguyên tiếng Anh.
- Dự án cộng đồng độc lập, không phải bản dịch chính thức của Orca.
- ✨ **Tự động đồng bộ hàng ngày** — workflow tự động kiểm tra bản release mới nhất của Orca mỗi ngày và mở issue khi có chuỗi mới, giúp bản dịch luôn cập nhật kịp thời.

> ⭐ Nếu Plugin hữu ích và giúp bạn tiết kiệm thời gian, đừng quên để lại một ⭐ cho repo nhé! Sự ủng hộ của bạn là động lực để mình tiếp tục phát triển và cải thiện Plugin tốt hơn mỗi ngày.

## Cài đặt

1. Trong Orca, mở **Settings → Plugins → Add plugin → From a Git URL**.
2. Nhập `https://github.com/longnm2704/orca-language-pack-vi`.
3. Bật plugin, rồi chọn **Tiếng Việt** tại **Settings → Appearance → Language**.

Để cập nhật, vào **Settings → Plugins**, sau đó chọn lại **Tiếng Việt** nếu cần. Nếu bạn cài từ thư mục cục bộ, hãy tự cập nhật thư mục đó.

### Cài thủ công từ bản release

Tải file ZIP ở trang [Releases](https://github.com/longnm2704/orca-language-pack-vi/releases), giải nén vào thư mục plugin của Orca rồi làm mới danh sách plugin.

## Phạm vi dịch

Bản dịch được đối chiếu với `reference/orca.json`, ảnh chụp catalog tiếng Anh của Orca đã loại các key được bảo vệ. Snapshot được làm mới từ tag release mới nhất của Orca bằng `make sync` (mặc định). Một số nội dung vẫn có thể hiện bằng tiếng Anh:

- hộp thoại bảo mật, vì Orca không cho plugin dịch các hộp thoại này;
- nội dung đến từ các extension khác;
- chuỗi mới được thêm trong các phiên bản Orca mới hơn bản tham chiếu.

## Phát triển

Yêu cầu: Node.js 26.3.0 (cố định trong `.nvmrc`; chạy `nvm use`), `make`, `zip` và `orca` CLI để đóng gói.

```sh
make help       # liệt kê các lệnh
make validate   # kiểm tra bản dịch
make check      # validate + trình kiểm tra plugin của Orca
make sync       # cập nhật reference từ tag release mới nhất (REF=<tag> để dùng tag khác)
make todo       # đếm số key chưa dịch và số key đã đổi
make package    # validate, rồi tạo dist/orca-language-pack-vi-<version>.zip
make topic      # chạy một lần: thêm topic orca-plugin cho repo GitHub
make release    # validate, tạo tag vX.Y.Z và push (xem mục Phát hành)
make clean      # xoá dist/
```

### Cấu trúc dự án

| Đường dẫn | Mục đích |
| --- | --- |
| `orca-plugin.json` | Manifest của plugin (phiên bản, phiên bản Orca tối thiểu) |
| `locales/vi-VN.json` | Bản dịch tiếng Việt |
| `reference/orca.json` | Danh sách chuỗi tiếng Anh tham chiếu |
| `reference/todo.json` | Key cần dịch (`missing`) hoặc cần xem lại (`changed`) sau mỗi lần sync |
| `scripts/keep-english.json` | Thuật ngữ bắt buộc giữ nguyên tiếng Anh |
| `scripts/forbidden-terms.json` | Cụm từ không được xuất hiện trong bản dịch |

### `make validate` kiểm tra những gì

Độ phủ key, biến nội suy và biến mẫu, inline code, URL, thẻ markup, key không hợp lệ, ký tự điều khiển, ngắt dòng, giới hạn độ dài và thuật ngữ. Nếu Orca được cài ở vị trí chuẩn trên Windows, lệnh này còn kiểm tra chính sách chuỗi được bảo vệ; đặt biến `ORCA_RESOURCES` để trỏ tới bản cài khác.

### Cập nhật khi Orca ra phiên bản mới

1. `make sync` làm mới `reference/orca.json`, xoá bản dịch của các key đã bị xoá, nâng `engines.orca` và ghi `reference/todo.json`. `todo.suggested` ánh xạ key thiếu cho bản dịch đã biết khi Orca đổi tên key.
2. Dịch các key trong `reference/todo.json` vào `locales/vi-VN.json`.
3. `make validate` phải báo 0 lỗi, sau đó làm theo mục [Phát hành](#phát-hành).

Bạn không cần tự theo dõi các bản release của Orca: workflow [Check Orca release](.github/workflows/check-orca.yml) chạy 3 lần mỗi ngày (khoảng 9:17, 17:17 và 1:17 giờ Việt Nam), đối chiếu với tag release mới nhất và mở (hoặc cập nhật) một GitHub issue khi có chuỗi chưa dịch hoặc đã thay đổi. Workflow không tự commit bản dịch cho phiên bản Orca mới. Nó chỉ tự sửa một trường hợp: chuỗi đã phát hành vi phạm quy tắc của orca.dev và làm gói bị gỡ khỏi danh sách. Khi đó workflow dịch lại chuỗi bằng model miễn phí trên OpenRouter (hoặc tạm dùng tiếng Anh), phát hành bản vá và mở một issue để bạn đọc lại. Có thể chạy ngay từ tab *Actions* hoặc bằng `gh workflow run check-orca.yml`.

## Phát hành

Một bản phát hành là một git tag `vX.Y.Z`. Push tag sẽ chạy [`.github/workflows/release.yml`](.github/workflows/release.yml): workflow đóng gói ZIP và tạo GitHub release; sau đó [orca.dev](https://orca.dev/plugins/add) tự liệt kê tag mới nhất. Không có form đăng ký và không có hàng đợi duyệt.

### Thiết lập một lần

- Repo phải là public, có `LICENSE` MIT và `orca-plugin.json` ở thư mục gốc. Không thêm trường `publisher`; `make validate` sẽ báo lỗi.
- Thêm topic GitHub để orca.dev tìm thấy repo:

  ```sh
  make topic   # tương đương: gh repo edit --add-topic orca-plugin
  ```

  `gh` phải đăng nhập bằng tài khoản sở hữu repo. Kiểm tra bằng `gh auth status`; đổi tài khoản bằng `gh auth switch`.

### Mỗi lần phát hành

1. Đảm bảo `main` đã cập nhật và `make check` thành công. Lệnh này chạy `make validate` và `orca plugin validate . --json`.
2. Chọn phiên bản theo [semver](https://semver.org): patch cho sửa lỗi bản dịch, minor cho bản tham chiếu Orca mới hoặc một đợt dịch lớn.
3. Đặt `version` trong `orca-plugin.json` và thêm mục có ngày ở đầu [CHANGELOG.md](CHANGELOG.md):

   ```md
   ## 1.1.2 — 2026-12-08

   - Short English bullet describing the change.
   ```

4. Commit toàn bộ thay đổi:

   ```sh
   git add -A
   git commit -m "chore(release): bump version to 1.1.2"
   ```

5. Phát hành:

   ```sh
   make release
   ```

   Lệnh chạy `make check`, dừng nếu thư mục làm việc còn thay đổi chưa commit hoặc tag `vX.Y.Z` đã tồn tại, push `main`, rồi tạo annotated tag và push tag đó. Phiên bản lấy từ `orca-plugin.json`.

6. Chờ workflow **Release** trong tab *Actions* của repo. Workflow kiểm tra tag có bằng `v<version>` trong `orca-plugin.json` hay không, chạy `make validate zip` và đăng `orca-language-pack-vi-<version>.zip` lên GitHub release. Có thể theo dõi ngay từ terminal:

   ```sh
   gh run watch
   gh release view vX.Y.Z
   ```

7. Kiểm tra trang liệt kê tại <https://orca.dev/plugins/longnm2704/orca-language-pack-vi>. Thường cập nhật trong vòng một giờ, và nếu plugin chưa được liệt kê thì trang sẽ nêu lý do.

### Tạo tag thủ công

`make release` tương đương với:

```sh
make check
git push origin main
git tag -a v1.1.2 -m v1.1.2
git push origin v1.1.2
```

Tag phải khớp với `version` trong `orca-plugin.json`, nếu không workflow sẽ lỗi.

### Xử lý khi release lỗi

- **Không bao giờ dời hoặc dùng lại tag đã công bố.** orca.dev ghim mỗi tag vào đúng commit của nó. Hãy sửa lỗi, tăng lên phiên bản patch kế tiếp rồi phát hành lại.
- **Workflow lỗi và orca.dev chưa liệt kê tag:** xoá tag rồi thử lại với cùng phiên bản.

  ```sh
  git tag -d vX.Y.Z
  git push origin :refs/tags/vX.Y.Z
  gh release delete vX.Y.Z --yes   # chỉ khi release đã được tạo
  ```

- **Đóng gói ZIP trên máy** để kiểm tra: `make package` ghi ra `dist/orca-language-pack-vi-<version>.zip`.
- **Bản đã cài** được cập nhật tại **Settings → Plugins**. Orca kiểm tra khi khởi động và mỗi 6 giờ, và cài bản mới khoảng 12 giờ sau khi bản đó được liệt kê.

Danh sách trên marketplace của Orca có thể chậm hơn GitHub release; phiên bản hiển thị ở trang chi tiết của plugin đã cài mới là phiên bản chính xác.

## Đóng góp

Thấy bản dịch sai hoặc chưa tự nhiên? Hãy mở issue kèm ảnh chụp màn hình (hoặc tên trang) và đoạn văn bản bị ảnh hưởng.

### Cách đóng góp bản dịch

1. Chạy `make sync` và dịch mọi key trong `reference/todo.json` vào `locales/vi-VN.json` (xem mục *Cập nhật khi Orca ra phiên bản mới*).
2. Chạy `make validate`; sửa mọi lỗi.
3. Commit với thông báo Conventional Commits (xem `AGENTS.md`).
4. Mở pull request vào `main`.

## Thuật ngữ

Repo giữ một số thuật ngữ tiếng Anh và chặn các cụm dịch máy thường gặp (xem `scripts/keep-english.json` và `scripts/forbidden-terms.json`):

| Tiếng Anh | Dùng | Không dùng |
| --- | --- | --- |
| AI | AI | trí tuệ nhân tạo |
| agent, subagent | agent, subagent | tác nhân, đặc vụ |
| model | model | mô hình, người mẫu |
| prompt | prompt | lời nhắc |
| merge | merge | hợp nhất |
| commit, push, pull, fetch, stage | commit, push, pull, fetch, stage | cam kết, đẩy, kéo, dàn dựng |
| repository | repo, kho mã | kho lưu trữ |
| file | tệp | tập tin |
| rate limit | giới hạn tốc độ | giới hạn tỷ lệ |
| workspace | không gian làm việc | workspace |
| settings | Cài đặt | thiết lập (dùng "Cài đặt" cho tên màn hình) |

Khi không chắc, hãy theo phong cách của các bản dịch hiện có cho các key tương tự.

## Giấy phép

[MIT](LICENSE) © 2026 NGUYEN MINH LONG
