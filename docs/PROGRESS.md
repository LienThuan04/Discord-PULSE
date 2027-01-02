# PROGRESS — Discord-PULSE

Cập nhật: 2027-01-02 bởi Antigravity. Đồng bộ URL repo sang `https://github.com/LienThuan04/Discord-PULSE` across code & docs và cập nhật bộ icon chính thức sang logo **Signal Crest** (`#5865F2` + `#23A55A`) trong `public/brand/icon.svg`, `src/app/icon.svg`, `CardStudio.tsx`, `README.md`, `wiki/Home.md` và `docs/PROJECT.md`.

## Đang làm

- Không có việc dang dở; mọi thay đổi logo **Signal Crest**, URL đồng bộ, tài liệu và wiki đã hoàn tất và kiểm tra đạt chuẩn.

## Bước tiếp theo

Sẵn sàng cho các đợt phát triển theme/tính năng tiếp theo hoặc tạo release mới khi cần.

## Nhật ký

- 2027-01-02 · Antigravity · **Đồng bộ URL repo `Discord-PULSE` & cập nhật logo mới Signal Crest:**
  - Cập nhật [public/brand/icon.svg](../public/brand/icon.svg) và [src/app/icon.svg](../src/app/icon.svg) trùng khớp byte-by-byte (`512×512`), cập nhật chú thích `Mark` trong [CardStudio.tsx](../src/components/studio/CardStudio.tsx) cùng mục `## Icon` & `alt` trong [README.md](../README.md), [wiki/Home.md](../wiki/Home.md) và [docs/PROJECT.md](PROJECT.md). Xuất đủ delivery kit (`logo-kits/discord-pulse/` trong artifact ngoài repo).
  - Đồng bộ `REPO`, `BOT_USER_AGENT`, `repository.url`, `REPO_URL` và các liên kết README/wiki/AGENTS từ `Discord-Github-Profile` sang `Discord-PULSE`.
  - Kiểm tra: `svg_audit.py` **99/100**, `pnpm.cmd lint` exit `0`, `pnpm.cmd typecheck` exit `0`, `python scripts/check-doc-links.py` (`102` local paths/anchors, `0 errors`), `vitest run --maxWorkers=1` (**45/45 files, 2595/2595 tests pass**). · (đã commit và đồng bộ wiki).

- 2026-12-06 · Antigravity · **Thay CSS giả `pf-enter` bằng phát lại native đa lớp Discord Profile Effect cho SVG (khớp với Web `/live/[id]`):**
  - **Nhúng mọi layer gốc của từng user trong SVG ([profile-look.tsx](../src/card/parts/profile-look.tsx)):** `effectPlan()` giữ toàn bộ `svgLayers` theo `zIndex, start` (cả intro `loop: false` lẫn layer lặp); thêm `effectLayerFallbacks()` tạo chuỗi `[animated=true&format=webp (1/2 res), animated=true&format=webp (1/3 res), still]` để APNG gốc quá nặng tự hạ bậc sang WebP động của Discord CDN trước khi lùi về `still`.
  - **Đồng bộ timing theo metadata Discord bằng CSS thuần:** Thêm `svgLayerTiming()` sinh `pf-fx-delayed`, `pf-fx-timed`, `@keyframes pf-fx-show` / `pf-fx-hide` và `@keyframes pf-fx-c<duty>` theo đúng `start`, `duration`, `loopDelay` của hiệu ứng; gắn `pf-svg-anim` ẩn `.pf-fx-still` khi base layer `start === 0` tải xong (và giữ tĩnh dưới `prefers-reduced-motion: reduce`). Gỡ bỏ hoàn toàn `pf-enter` / `@keyframes pf-fx-enter`.
  - **Nâng trần asset ([assets.ts](../src/lib/svg/assets.ts)):** Nâng `"profile-effect"` từ `384 KiB` lên `1536 KiB` (`1.5 MiB`) và `maxTotalBytes` từ `660 KiB` lên `2200 KiB` để vừa chứa avatar decoration động vừa chứa nhiều lớp intro/loop gốc của từng user mà vẫn dưới giới hạn 5 MB của GitHub Camo (các ví dụ trong `public/examples/` giữ `< 1 MB`).
  - **Tests & Docs:** Cập nhật [tests/profile-assets.test.ts](../tests/profile-assets.test.ts), [tests/profile-look.test.tsx](../tests/profile-look.test.tsx), [README.md](../README.md), [wiki/Home.md](../wiki/Home.md), [THEME-CONTRACT.md](THEME-CONTRACT.md) và tái tạo 144 SVG trong `public/examples/`. · (chưa commit/push).

- 2026-12-06 · Antigravity · **Sửa phân tầng `ProfileEffect` không che chữ/tag, bật `<video>` nameplate trên `member`, & phát lại hiệu ứng mỗi lần tải trang:**
  - **Không che chữ/tag/badge/panel ở mọi theme:** Đặt `.pf-effect` tại `z-index: 1` ([profile-look.tsx](../src/card/parts/profile-look.tsx)) và nâng toàn bộ lớp chữ, guild tag, badge, bio, timer và panel nội dung lên `z-index: 2` trên cả 12 theme overlay (`profile`, `nitro`, `glass`, `activity`, `wave`, `chat`, `terminal`, `neon`, `retro`, `polaroid`, `mobile`, `voice`; giữ `.dgp-polaroid .polaroid-photo .pf-effect{z-index:2}` dưới tem ảnh `z-index: 3`, và 4 theme strip `banner`, `badge`, `compact`, `member` dùng `pf-underlay` `z-index: -1`). Riêng trên `wave`, gỡ `z-index:1;isolation:isolate` khỏi `.wave-panel` trong [wave-css.ts](../src/card/themes/wave-css.ts) để sóng vẫn nổi trên nameplate nhưng hiệu ứng cánh hoa nằm trên cả sóng lẫn nameplate mà không đè chữ/DEV tag/Spotify.
  - **Mở nameplate `<video>` & cosmetic động trên `member` / Live:** Gỡ `options={{ ...options, animated: false }}` khỏi `<BannerFill>` trong [member.tsx](../src/card/themes/member.tsx) và cho `staticIdentity()` trong [theme-kit.tsx](../src/card/parts/theme-kit.tsx) trả nguyên `props` khi `target === "live"` (SVG vẫn giữ ảnh tĩnh nhỏ gọn).
  - **Phát lại hiệu ứng mỗi lần load trang:**
    - **Live (`/live/[id]` & Studio):** [ProfileEffectPlayer.tsx](../src/live/ProfileEffectPlayer.tsx) gắn `?r=<run>-<cycle>` vào URL Discord CDN mỗi lần mount/loop để trình duyệt chạy lại APNG `num_plays=1` từ frame 0 thay vì đứng ở frame cuối trong cache.
    - **SVG (`/api/[id]`):** [profile-look.tsx](../src/card/parts/profile-look.tsx) gắn class `pf-enter` (cùng `@keyframes pf-fx-enter` trong `prefers-reduced-motion: no-preference`) chạy lại mượt mỗi lần mở/refresh trang cùng layer APNG lặp dưới trần 1 MB.
  - **Tài liệu & kiểm tra:** Cập nhật [README.md](../README.md), [wiki/Home.md](../wiki/Home.md), [THEME-CONTRACT.md](THEME-CONTRACT.md), [tests/profile-look.test.tsx](../tests/profile-look.test.tsx), [tests/live.test.tsx](../tests/live.test.tsx); tái tạo 144 SVG trong `public/examples/`. Chạy `eslint` exit `0`, `tsc --noEmit` exit `0`, `python scripts/check-doc-links.py` (`0 errors`), `vitest run --maxWorkers=1` (**45/45 files, 2594/2594 tests pass**), `next build` exit `0`. · (chưa commit/push).

- 2026-12-06 · Antigravity · **Kiểm tra & sửa đồng bộ toàn bộ 16 theme × 35 option giữa Web (`/live` & Studio) và SVG (`/api/[id]`):**
  - **Sóng sau trên `wave` (`waveBackColor`):** [wave.tsx](../src/card/themes/wave.tsx) trước đó gán cứng `#075572` (xanh dương-lục) cho Spotify `#1db954` và trộn navy `#07111f` cho màu khác, gây 2 màu lệch tông. Đã thay bằng `waveBackColor()` trong [wave-color.ts](../src/card/parts/wave-color.ts) tính mã hex `#rrggbb` tối hơn theo đúng tông màu chính (`#1db954` → `#127334`, `#8b6dd8` → `#564486`), và nâng sáng nhẹ cho nền quá tối (`#111827` → `#3c424e`), đồng bộ 100% giữa Web/Live, SVG và GitHub Camo. *(Lưu ý: `discord-pulse-lian.vercel.app` hiện vẫn chạy bản `6419156` cho tới khi push.)*
  - **`wave` avatar ring parity:** khi chọn `ring` khác `"status"` (và `status_style !== "ring"`), `--wave-status` lùi về `var(--bg)` để tránh vẽ viền trạng thái kép quanh avatar.
  - **SVG route `ignore_app_id` ([route.ts](../src/app/api/[id]/route.ts)):** gọi `filterApplications()` trước khi `slice(0, maxVisible)` cho `withAppIcons`, đồng thời bổ sung `"banner"`, `"retro"`, `"polaroid"`, `"voice"` vào `singleActivity`.
  - **`nitro` `8vw` Web-vs-SVG ([nitro.tsx](../src/card/themes/nitro.tsx)):** thay `clamp(24px,8vw,34px)` bằng `--nitro-name` tính theo `options.width` (`Math.min(34, Math.max(24, Math.round(options.width * 0.08)))`) để cỡ chữ SVG và Web/Studio khớp nhau.
  - **`badge` border ([badge.tsx](../src/card/themes/badge.tsx)):** gỡ `.dgp-badge{border-color:var(--accent)!important}` để `border=subtle` phân biệt rõ với `border=accent`.
  - **Kiểm tra & docs:** Thêm tests trong [tests/wave.test.tsx](../tests/wave.test.tsx) và [tests/route.test.ts](../tests/route.test.ts), cập nhật [THEME-CONTRACT.md](THEME-CONTRACT.md), tái tạo 144 SVG mẫu; `eslint`, `tsc --noEmit`, `check-doc-links.py`, `vitest run --maxWorkers=1` (**45/45 files, 2593/2593 tests pass**), `next build` exit `0`. · (chưa commit/push).

- 2026-12-06 · Antigravity · **Mở rộng hiển thị bio sang 13 theme, sửa hiệu ứng Profile Effect động (SVG & Live) & sửa phân lớp `wave`/`chat`:**
  - **Hiển thị bio (`aboutFields` / `hide_kv`):** Bổ sung render bio tôn trọng `hide_kv` và khớp `measure()` vào 8 theme còn thiếu: [banner.tsx](../src/card/themes/banner.tsx), [chat.tsx](../src/card/themes/chat.tsx), [neon.tsx](../src/card/themes/neon.tsx), [mobile.tsx](../src/card/themes/mobile.tsx), [voice.tsx](../src/card/themes/voice.tsx), [polaroid.tsx](../src/card/themes/polaroid.tsx), [activity.tsx](../src/card/themes/activity.tsx), [retro.tsx](../src/card/themes/retro.tsx) (cộng với `profile`, `nitro`, `glass`, `wave`, `terminal` sẵn có → đủ 13 theme; chỉ 3 theme dải đơn `member`, `compact`, `badge` giữ thiết kế tối giản không bio).
  - **Profile Effect động & phân lớp:**
    - [profile-look.tsx](../src/card/parts/profile-look.tsx): `effectPlan()` bổ sung `svgLayers` để render cả layer APNG lặp (`layer.loop`) khi `target="svg"` và `animated=true` (fallback sạch về `staticUrl` khi vượt ngân sách hoặc offline); chuyển `chat` ra khỏi `pf-underlay` (chỉ còn 4 theme dải ngắn `banner`, `badge`, `compact`, `member` dùng `pf-underlay`).
    - [ProfileEffectPlayer.tsx](../src/live/ProfileEffectPlayer.tsx): theo dõi trạng thái `onLoad`/`complete` của từng `LayerImg` qua `activeLoaded` để chỉ gắn class `.pf-ready` (ẩn `.pf-fx-still`) khi có ít nhất 1 layer APNG thực sự load xong, tránh chớp rỗng hoặc mất hình khi mạng chậm / replay.
    - [wave.tsx](../src/card/themes/wave.tsx) & [wave-css.ts](../src/card/themes/wave-css.ts): gỡ `className="pf-underlay"` và rule `.pf-effect.pf-underlay{z-index:-3}` để profile effect không bị `.wave-panel` cắt cụt.
    - [CardStudio.tsx](../src/components/studio/CardStudio.tsx): vô hiệu hóa nút **Replay effect** khi `animated=false`.
  - **Kiểm tra & tài liệu:** Cập nhật [tests/profile-layering.test.tsx](../tests/profile-layering.test.tsx), [tests/profile-look.test.tsx](../tests/profile-look.test.tsx); tái tạo 144 SVG trong `public/examples/`; cập nhật [README.md](../README.md), [wiki/Home.md](../wiki/Home.md), [docs/THEME-CONTRACT.md](../docs/THEME-CONTRACT.md). Chạy `eslint` exit `0`, `tsc --noEmit` exit `0`, `python scripts/check-doc-links.py` (`Checked 100 local paths/anchors`, `0 errors`), `vitest run --maxWorkers=1` (**45/45 files, 2591/2591 tests pass**), `next build` exit `0`. · (chưa commit/push).

- 2026-12-06 · Antigravity · **Sửa `showBanner=static`, làm rõ tài liệu legacy URL & cập nhật embed sóng động trên `LienThuan04/README.md`:**
  - **Chẩn đoán wave đứng yên:** [LienThuan04/README.md](../../LienThuan04/README.md) vẫn nhúng URL cũ `?animatedDecoration=false&showDisplayName=true&showBanner=static&theme=dark&bg=161b22` (`&` chưa escape). Trong [src/lib/options.ts](../src/lib/options.ts), `legacyOptions()` ánh xạ `animatedDecoration` → `animated`, nên `animatedDecoration=false` tắt luôn `waveMotionCss` (`@keyframes dgp-wave-drift` / `dgp-wave-drift-rev`). Ngoài ra `legacyOptions()` trước đó chỉ nhận `showBanner=true|animated|false` mà bỏ sót `showBanner=static`.
  - **Đã sửa & cập nhật:** Thêm `"static"` vào nhánh `showBanner` của `legacyOptions()` trong [src/lib/options.ts](../src/lib/options.ts) và bổ sung kiểm tra trong [tests/wave-options.test.ts](../tests/wave-options.test.ts) (vẫn giữ nguyên hợp đồng `animated=false` tắt motion). Cập nhật bảng `Old card URLs` trong [README.md](../README.md) và [wiki/Home.md](../wiki/Home.md). Thay 3 dòng embed Discord trong `LienThuan04/README.md` sang `?theme=wave&amp;mode=dark&amp;bg=161b22` và `?theme=wave&amp;mode=light&amp;bg=f6f8fa`.
  - **Kiểm tra:** `eslint` exit `0`, `tsc --noEmit` exit `0`, `vitest run --maxWorkers=1` (**45/45 files, 2575/2575 tests pass**), `python scripts/check-doc-links.py` (**0 errors**, 100 local paths/anchors), `next build` exit `0`, và probe trực tiếp 2 URL live trên `discord-pulse-lian.vercel.app` (HTTP 200, ~714.3 KB < 1 MB, có đủ `dgp-wave-drift`, `dgp-wave-drift-rev`, `wave-edge-back`, `wave-edge-front`). · (chưa commit/push).

- 2026-12-06 · Antigravity · **Sửa lỗi CI sau commit `34056fb` (Google AI Studio) & đồng bộ tài liệu:**
  - **Nguyên nhân CI fail (GitHub Actions Run #32):** Commit `34056fb` đã minify `package.json` về 1 dòng (thoát chuỗi `\u0026\u0026`) và xóa mất trường `"packageManager": "pnpm@11.22.0"`, khiến bước `pnpm/action-setup@v6` bị lỗi ngay đầu cả 3 job (`quality`, `build`, `audit`). Ngoài ra commit `34056fb` cũng xóa toàn bộ chú thích và giá trị mặc định trong `.env.example`, và để lại 2 file nháp không được tham chiếu trong `public/assets/aistudio/` (`Paste_December_04__2026_-_7_18PM_3517a505`, `image_5a62a3e4.png`).
  - **Đã sửa:** Khôi phục [package.json](../package.json) chuẩn format 2-space với `"packageManager": "pnpm@11.22.0"` (giữ nguyên các bản dependency vừa bump: `vitest@5.1.2`, `@types/node@26.6.11`, `@opennextjs/cloudflare@^1.20.19`, `wrangler@^4.169.0`, `@types/react@19.3.3`) và khôi phục [.env.example](../.env.example) từ `ead61a3`. Giữ nguyên `public/assets/aistudio/` chờ người dùng xác nhận xóa.
  - **Tài liệu:** Cập nhật [README.md](../README.md) và [wiki/Home.md](../wiki/Home.md) theo các thay đổi trong `34056fb` (ô User ID trống mặc định, `idle_text` trên `member`/`compact`/`badge`, `banner_source=nameplate` nhuộm `--accent`, `wave_color=auto` ưu tiên `accent`, và `allowedDevOrigins` trong `next.config.ts`).
  - **Kiểm tra local:** `pnpm install --frozen-lockfile` (`733` lockfile entries), secret/`.env` guard exit `0`, `eslint` exit `0`, `tsc --noEmit` exit `0`, `tsx scripts/generate-examples.ts` (`144` examples, sửa chênh lệch CRLF checkout trên Windows), `vitest run --maxWorkers=1` (**45/45 files, 2575/2575 tests pass**), `python scripts/check-doc-links.py` (**0 errors**), `next build` exit `0`. · (chưa commit/push).
- 2026-12-04 · Gemini · Kiểm tra toàn diện 16 theme × từng option tùy chỉnh và sửa lỗi (`src/card/parts/theme-kit.tsx`, `src/card/themes/{member,compact,activity,glass,badge,nitro,terminal,retro}.tsx`, `tests/themes.test.tsx`, `public/examples/`):
  - `currentPresence()` (`src/card/parts/theme-kit.tsx`): cho phép `idle_text` tùy chỉnh của người dùng hiển thị trên `member`, `compact` và `badge` ngay cả khi `hide_status=false` (trước đó chỉ hiện `Online`/`Idle`/`Do not disturb` trừ khi bật `hide_status`).
  - `banner_source="nameplate"` trên `compact`, `activity`, `badge`, `terminal`, `retro`: mở phạm vi `accentScope` khi chọn `Nameplate` để lấy màu palette từ nameplate nhuộm vào `--accent` (trước đó luôn trả về `ACCENT` mặc định).
  - Thay các mã màu `#5865f2` / `#0a0d3a` / `#111338` cứng trong CSS của `member`, `glass`, `compact`, `activity`, `nitro`, `badge` bằng `color-mix(in srgb, var(--accent) ...)` và `color-mix(in srgb, var(--bg) ...)` để tùy chỉnh `Accent color` và `Background` phản hồi trực quan trên mọi trạng thái; xóa tham số trùng trong `supportedParams` của `member` và `terminal`.
  - Tái tạo 144 SVG trong `public/examples/` và thêm unit tests; kiểm tra 2575/2575 tests (45 files) đạt · (chưa commit).
- 2026-12-04 · Gemini · Để trống ô nhập `YOUR DISCORD USER ID` mặc định và đồng bộ màu `Accent color` trên theme `wave` (`src/components/studio/CardStudio.tsx`, `src/card/parts/wave-color.ts`, `src/card/themes/wave-css.ts`, `tests/wave.test.tsx`, `tests/studio-style.test.tsx`):
  - Để trống ô nhập `YOUR DISCORD USER ID` (`value=""`, kèm placeholder hướng dẫn) khi đang dùng `DEMO_ID` mặc định hoặc khi bấm `Reset`, giúp người dùng nhập trực tiếp ID của mình mà không cần xóa ID mẫu (card xem trước vẫn dùng `DEMO_ID` làm dữ liệu demo).
  - Cho phép `Accent color` đổi trực tiếp màu sóng trên theme `wave` khi `Liquid panel color` đang để `Auto`, đồng thời cô lập stacking context của `.wave-panel` (`z-index: 1; isolation: isolate`) và cố định chiều cao sóng sau `21px` để đỉnh sóng trước và thân panel luôn đồng nhất 100% một màu · (chưa commit).
- 2026-12-04 · Gemini · Cập nhật theme `wave` (`src/card/themes/wave.tsx`, `src/card/themes/wave-css.ts`, `tests/wave.test.tsx`) khớp với mẫu card chuẩn và sửa lỗi 3 màu lệch nhau ở dải sóng:
  - Phân tầng `z-index` rõ ràng giữa nền header (`.wave-art-zone`, `z-index: -4`), lớp phủ hiệu ứng (`.pf-effect.pf-underlay`, `z-index: -3`), sóng sau tối hơn (`.wave-edge-back`, `z-index: -2`, `fill: var(--wave-back)`) và sóng trước + thân panel dưới (`.wave-edge-front` và `.wave-panel-surface`, cùng `z-index: -1` và cùng màu `var(--wave-fill)`), giúp phần sóng uốn lượn phía trước và khối nền phía dưới liền một màu duy nhất, không còn bị gradient xanh của `.wave-art-zone` đè lên vùng giao 21px (`y = 79..100px`).
  - Giữ ảnh nameplate/banner liền mạch trong `.wave-art-zone`, bố cục badge nằm dưới dòng tên + guild tag, viền trạng thái 3px quanh avatar (`--wave-status`), 2 lớp sóng `1440×21` chuyển động ngược chiều (`dgp-wave-drift` & `dgp-wave-drift-rev`).
  - Sinh lại toàn bộ 144 SVG trong `public/examples/`; kiểm tra 2573/2573 tests (45 files) đạt · (chưa commit).
- 2026-12-04 · Gemini · Thêm `allowedDevOrigins` (`**.run.app`, `**.google.com`, `**.usercontent.goog`, `NG_ALLOWED_HOSTS`) vào `next.config.ts` để sửa lỗi Next.js 16 chặn `403 Forbidden (Unauthorized)` các gói JS `/_next/static/chunks/*` khi chạy qua reverse proxy trên preview, khôi phục hoàn toàn tương tác đổi theme và controls trong Card Studio · (chưa commit).
- 2026-12-01 · Copilot · Đã merge `main` vào PR bump Vitest và tái tạo `pnpm-lock.yaml`; frozen install và 2573/2573 tests (45 files) đạt. Commit: `3381a38`.
- 2026-12-01 · Antigravity · **Bổ sung CI/CD & quy chuẩn repo sản phẩm (`.github/`):** chưa commit/push.
  - Nâng cấp `.github/workflows/ci.yml` thành 3 job song song (`quality`: secret/`.env` guard, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `python3 scripts/check-doc-links.py`; `build`: `pnpm build` + `pnpm exec opennextjs-cloudflare build`; `audit`: `pnpm audit --prod --audit-level=high`).
  - Thêm `.github/dependabot.yml`, `.github/PULL_REQUEST_TEMPLATE.md`, `.github/ISSUE_TEMPLATE/{bug_report,theme_request}.yml` và gắn badge CI/MIT lên `README.md`.
- 2026-11-14 · Claude · Renamed product to Discord-PULSE (PULSE = Profile User Live Status Engine), moved production host to `discord-pulse-lian.vercel.app`, origin now `LienThuan04/Discord-PULSE.git`. Repo commit `dc3ad23` (Co-authored-by DanGuangLT) on `main`, profile README `a91b36b` on `LienThuan04/main`, wiki `3e7fbb8`. Verified: lint/typecheck 0, 2573/2573 tests, build OK, link check 0 errors, production live with PULSE metadata and full frame+effect.
- Phase 9 đang triển khai (đã gộp trong `dc3ad23`): theme `wave`, màu theo ứng dụng, URL cũ và Studio. Git sạch tại `e5c9c07`; không commit/push. Kế hoạch: `docs/superpowers/plans/2026-11-13-wave.md`. Parser/mặc định/legacy đã triển khai test-first (22 test đỏ ban đầu), bộ lọc ID và Studio switch đã qua 38/38 test phạm vi. Hai test wave còn chờ đăng ký theme. Đang thêm gallery/tài liệu và chờ layout; tiếp theo chạy toàn bộ QA theo `phase9.md`. Graph cũ có node `presence-kit.tsx` không còn tồn tại; đã đọc các part thực tế, sẽ update graph cuối phiên.

## Trạng thái xác minh hiện tại

- `pnpm.cmd lint`, `pnpm.cmd typecheck`, `pnpm.cmd test --maxWorkers=1`, `pnpm.cmd build`: exit 0; **2387/2387 tests, 36 files**, gồm 421 worst-case tests. Dùng một worker để giữ RAM thấp; tsx cần normal OS do lỗi sandbox `uv_os_get_passwd ENOMEM` đã ghi trong gotchas.
- `pnpm.cmd examples --matrix-dir .verification/phase8-matrix`: exit 0; 136 SVG offline (60 theme/mode/extras + 10 showcase + 66 style/control), 4068–745963 B; thêm 300 matrix, 3357–745963 B. Cả 436 SVG qua XML/resource/dimension/budget check; integration test chặn mạng và so SHA-256 hai lần sinh.
- Effect giữ nguyên opacity, nằm dưới chữ/panel trên chat/banner/badge/compact/member; theme cao giữ nguyên overlay. Badge giữ scale/overflow crown, front layer sau pill; nền label riêng đạt contrast dark 15.50:1, light 13.31:1.
- Đã xem đủ 30 ảnh API 2× (15 theme × dark/light, kiểm tra tại 1×), Studio 1440/390, focus, live intro/loop/reduced-motion trong scratchpad `agy/phase8-out/`. Studio: 73 controls có accessible name, focus 3 px, keyboard đúng, không overflow 390 px; live không ảnh lỗi/JS exception, iframe height 639 px. Review độc lập không có phát hiện.
- Benchmark production riêng 15 theme: 30/30 HTTP 200; cold 1313–2152 ms, warm 393–538 ms, lớn nhất 761193 B, cache đúng. Badge label mới thêm 167 B (ảnh kiểm tra dark 92489 B). Chưa đo Camo công khai vì chưa có deployment/domain.
- README/wiki đủ 15 theme, 35 tham số, sources/privacy, live/iframe và Vercel. Link check exit 0: 89 local paths/anchors, 9/9 remote HTTP 200, một placeholder origin giữ nguyên. Không thêm runtime dependency.
- `python -m graphify update .`: exit 0, 1248 nodes / 3568 edges; extractor vẫn bỏ qua CSS và một số test/data không có symbol. Kiểm tra cuối: port 3103 không có listener, không còn Chrome/server QA; không đụng port 3000.

## Bước tiếp theo

- 2026-11-13: **khung và hiệu ứng không còn phụ thuộc vào việc dstn sống hay server ấm** (người dùng giao "tự làm cách tối ưu nhất cho cả người dùng ngoài lẫn chủ repo"). **CHƯA commit/push**, chờ người dùng cho phép.
  - Thứ tự ưu tiên cho mỗi món (effect/frame): (1) dstn trả kịp budget; (2) Lanyard KV `profile_effect`/`profile_frame` (SKU hoặc `none`); (3) bản tốt gần nhất trong kho Upstash (`src/lib/discord/profile-store.ts`, 90 ngày, `GETEX`, chỉ chấp nhận URL `cdn.discordapp.com`). Các trường khác lấy từ dstn, nếu không có thì từ kho.
  - Kho chỉ bật khi có `KV_REST_API_URL`/`KV_REST_API_TOKEN` hoặc `UPSTASH_REDIS_REST_*`; HTTPS bắt buộc, trừ localhost.
  - Studio có ô **Keep your frame and effect** (`CosmeticsLock.tsx`) hiện lệnh `/set` để copy; phần hướng dẫn KV đã thêm 2 key mới.
  - Kiểm: lint/typecheck/build 0, 2573/2573 test (45 file). E2E bằng `next start`, Upstash giả và mirror giả: lần 1 cold thì partial và kho nhận `SET`; tắt server (instance lạnh) và cho mirror chết thì vẫn đủ Sakura + Crystals + 3 badge từ kho, mất 0,5 s, cache dài, SVG 706 KB / 10 ảnh. Ảnh Studio 1440 px và 390 px (iframe) đều đúng.
  - Việc của người dùng: Vercel → Marketplace → Upstash for Redis → nối vào project `discord-pulse` (tự đặt `KV_REST_API_*`), rồi redeploy. Tuỳ chọn: `/set key:profile_effect value:1139323093991575696` và `/set key:profile_frame value:1484726324580061191` trong DM với bot Lanyard.
  - Đã bỏ phương án workflow GitHub tự đồng bộ KV, vì nó đọc cùng dstn và chỉ giúp được chủ repo.

- 2026-11-13: **sửa lỗi card production lúc có lúc mất khung/hiệu ứng hồ sơ** (tag `v1.0.2`; trên remote đã có `v1.0.1` của chủ repo ở `ecacfa2`).
  - Nguyên nhân: instance lạnh vượt budget 1,5 s nên render thiếu art; CDN giữ bản thiếu theo `stale-while-revalidate=3600`; host serverless có thể đóng băng request đang tải dở.
  - Sửa: `lookupProfileExtras()` trả `{ profile, complete, settled }`; `src/lib/cache-policy.ts` (`SNAPSHOT_CACHE`, `PARTIAL_CACHE`, `finishAfterResponse` dùng `after()`); `/api/[id]` và `/api/[id]/profile` cache ngắn `s-maxage=5` cho bản thiếu và khi Lanyard lỗi tạm thời; catalog lỗi chỉ cache 1 phút.
  - Kiểm: lint/typecheck/build 0, 2557/2557 test (43 file). Chạy `next start` với mirror giả chậm 2,5 s: lần đầu `null` + `s-maxage=5`, 3 s sau đủ Sakura + Crystals + SWR, mirror chỉ bị gọi 1 lần; SVG wave 706 KB, 10 ảnh.
  - Tài liệu: wiki (Caching, Troubleshooting), THEME-CONTRACT, PROJECT, decisions, gotchas.
  - Deploy của `e04fee6` lỗi `NEXT_NO_VERSION`: `virtualStoreDir: .verification/pnpm-virtual` nằm ngoài `node_modules`, nên build cache của Vercel khôi phục link gãy; bản tốt trước đó chạy không dùng cache. Sửa bằng 2 commit: `dc427bb` bỏ `virtualStoreDir`, nhưng vẫn lỗi vì pnpm tin file state; `d88cb6d` thêm `optimisticRepeatInstall: false` (đã tái hiện và kiểm trên bản clone). Deploy `6v8b0j0ol` Ready trong 47 s; production đủ Sakura + Crystals (wave 706 KB, README 172 KB, 10 ảnh).
  - Còn chờ người dùng: tag `v1.0.2` đang ở `e04fee6` (commit đó không build được trên Vercel khi có cache). Auto mode chặn việc dời tag sang `d88cb6d` và chặn tạo GitHub Release; nội dung release đã viết sẵn trong scratchpad của phiên Claude (`release-body.md`).

- 2026-11-13: **thêm deploy Cloudflare Workers qua OpenNext.**
  - Người dùng tự làm theo hướng dẫn; Claude kiểm tra rồi dọn ghi chú trong `pnpm-workspace.yaml`.
  - Gồm `@opennextjs/cloudflare` 1.20.16, `wrangler` 4.160.1, `allowBuilds.workerd`, `wrangler.jsonc` (Worker `discord-pulse`, `vars` có `FEEDBACK_URL=https://lian.harmanit.workers.dev`), `open-next.config.ts` mặc định, 4 script, ignore cho `.open-next`/`.wrangler`/`.dev.vars`, và `docs/DEPLOY-CLOUDFLARE.md`. Tag: `cloudflare-deploy-guide`.
  - Kiểm trên bản sao sạch: frozen install bằng pnpm 11 OK, typecheck/lint 0, build OK. Bước đóng gói OpenNext lỗi `EPERM symlink` vì Windows chưa bật Developer Mode.
  - Chưa tạo Worker trên dashboard: địa chỉ workers.dev hiện trả 404.
  - Người dùng đổi tên phụ workers.dev của tài khoản từ `lianharman` sang **`harmanit`**. Portfolio giờ ở `https://lian.harmanit.workers.dev`, Worker này sẽ ở `https://discord-pulse.harmanit.workers.dev`. Đã sửa `FEEDBACK_URL` và tài liệu, rồi chuyển tag `cloudflare-deploy-guide` sang commit mới.

- Commit đầu `da4a2ce` đã push lên `origin/main` (2026-11-13). CI lần đầu lỗi ở bước `pnpm install` (`ERR_PNPM_IGNORED_BUILDS` esbuild); đã sửa bằng `allowBuilds` trong `pnpm-workspace.yaml` (xem gotchas).
- 2026-11-13: thêm switch **Nameplate background** trong "Show on card" theo yêu cầu người dùng. Mặc định tắt; khi bật, đặt `banner_source=nameplate` để ảnh nameplate thay cho banner hồ sơ.
  - Switch chỉ hiện ở theme hỗ trợ cả `banner_source` lẫn `hide_nameplate`, và bị vô hiệu khi đang ẩn nameplate.
  - Kiểm tra: lint/typecheck 0, 2388/2388 test. Đã xem ảnh của `profile`/`nitro` và Studio.
  - Đã push trong `a321cf3`.
- 2026-11-13: đồng bộ tab Wiki giống repo Spotify: `Home.md`, `_Sidebar.md` và `_Footer.md` đã push lên `Discord-Github-Profile.wiki.git`. README trỏ sang tab Wiki; `wiki/Home.md` dùng URL tuyệt đối; link checker đối chiếu URL repo/wiki với checkout local.
- 2026-11-13: thêm theme thứ 16 **`wave`**, dựng lại card cũ của chủ repo.
  - Bố cục: header nền nameplate; khối "nước" gợn sóng dâng lên.
  - Tham số `wave_color=auto|hex`. `auto` chọn màu theo thứ tự: Spotify xanh, màu thương hiệu app, màu lấy từ ảnh hoạt động, rồi màu banner hồ sơ.
  - Tham số `ignore_app_id`. `THEME_DEFAULTS` (member/wave dùng nameplate). Map tham số URL cũ (`theme=dark`, `imgStyle`, `ignoreAppId`…).
  - Ai làm gì:
    - Codex viết phần chính rồi hết quota. agy Opus làm tiếp rồi cũng hết quota.
    - Claude khôi phục phần tử khối nước bị mất; bỏ hộp tối che nameplate; làm nhạt lớp phủ header.
    - Claude đưa header và khối nước về một stacking context, để hiệu ứng hồ sơ hiện trên ảnh nameplate nhưng dưới chữ.
    - Claude cập nhật README, wiki, contract và PROJECT.
  - Kiểm tra: lint/typecheck/build 0; 2521/2521 test (39 file); 144 example; link check 0 lỗi. Đã xem ảnh: so với card cũ, sáng/tối, `wave_color`, Studio, live.
  - Chưa commit.
- 2026-11-13 (tiếp): làm `wave` giống card cũ hơn.
  - Chữ trắng trên các màu trung tính như xanh Spotify; đổi sang chữ đen khi nền sáng. Ngưỡng tương phản trắng là 2,4.
  - Thanh tiến trình nằm một hàng: thời gian đã chạy, thanh, tổng thời gian.
  - Ảnh nền nameplate phủ cả header lẫn khối About, nên sóng luôn dâng lên trên ảnh.
  - Chip guild tag và badge nằm ngay sau tên; mặc định ẩn hàng thiết bị (`THEME_DEFAULTS.wave.hide_platforms`).
- 2026-11-13: biểu tượng trạng thái giống Discord (`src/card/parts/status-glyph.tsx`).
  - Trực tuyến: chấm xanh. Chờ: trăng khuyết vàng. Không làm phiền: chấm đỏ có vạch. Ngoại tuyến: vòng xám rỗng. Chỉ trên điện thoại: hình điện thoại xanh.
  - Áp dụng cho chấm ở avatar và các chấm nhỏ `mini/badge/note/polaroid/term`.
  - Budget CSS mặc định nâng lên 1400 ký tự.
- 2026-11-13: ô **Coming soon** ở lưới theme và link "Suggest a theme or feature" ở footer, cả hai trỏ tới `FEEDBACK_URL`.
  - `src/lib/feedback.ts`: biến server-side, mặc định là GitHub của chủ repo; `.env` local đặt `https://lianharman.netlify.app`.
  - README và wiki có mục "Feedback and ideas".
- 2026-11-13: cột xem trước trong Studio dính theo khi cuộn (`.previewColumn{position:sticky;top:20px}`), dừng ngang "Style it your way". Dưới 800px trở lại `static`. Đã xác nhận bằng CDP: `previewTop=20` khi `scrollY=1534` và `2043`.
- Kiểm tra: lint/typecheck/build 0; test và link check đều xanh; đã xem ảnh.
- Commit và push cùng đợt 13/11. Theo yêu cầu rõ ràng của người dùng, commit này có `Co-authored-by: DanGuangLT <phatmcpack@gmail.com>`, ngoại lệ so với quy tắc mặc định "không thêm Co-authored-by".
- 2026-11-13: icon ứng dụng mới `public/brand/icon.svg` thay favicon `src/app/icon.svg` và logo `Mark` của Studio (dùng `next/image`, `unoptimized`). Có test `tests/brand.test.tsx`.
  - Thiết kế gốc lấy cảm hứng từ avatar của chủ repo: ngọn lửa vũ trụ 3 lưỡi, vòng cổ 3 mũi nhọn, sao bốn cánh, chấm presence xanh.
  - README và wiki hiện icon ở đầu trang; README có thêm mục "Icon".
  - Push cùng đợt với wiki, theo yêu cầu người dùng.
- Production domain đã chọn: `https://discord-pulse-lian.vercel.app` (Vercel project `discord-pulse`). Chủ repo quyết định thời điểm ngừng deployment cũ **Profile_Discord**. Sau khi có public deployment, kiểm tra Camo thực tế. Báo cáo: scratchpad `agy/phase8-report.md`; lịch sử: `docs/memory/history.md`.

## Nhật ký

- 2026-11-13 · Codex · Phase 8: offline galleries/docs, worst-case tests, short-card readability, accessibility và release QA · (chưa commit).
- 2026-11-13 · Claude · Kiểm lại phase 8: lint/typecheck/build exit 0; 2387/2387 test đạt (`--maxWorkers=2`).
  - Sửa tương phản trên art hồ sơ: `chat` có tên `--role:#fff`; chip guild tag của `chat` và `banner` dùng nền tối `#18102fcc` (light mode trước đó gần như không đọc được).
  - Sinh lại `public/examples` (136 SVG) rồi xem ảnh chat/banner extras sáng/tối · (chưa commit).
