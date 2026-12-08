# PROJECT OVERVIEW — BÁO CÁO PHÂN TÍCH KIẾN TRÚC THỰC TẾ

> **Ngày khảo sát:** 2026-12-08  
> **Thư mục gốc dự án:** `/Users/aigen/Downloads/trang_wed_nha_hang`  
> **Định danh gói (`package.json`):** `he-thong-website-nha-hang-8-concepts` — phiên bản `0.3.0`  
> **Phạm vi khảo sát:** Đọc trực tiếp 100% cấu trúc mã nguồn thực tế (89 file trong `src/` + 6 file cấu hình gốc), kiểm tra tĩnh ở chế độ chỉ đọc, không chỉnh sửa bất kỳ file hiện có nào.

---

## 1. Cấu Trúc Thư Mục Thực Tế

Dự án hiện đặt trực tiếp mã nguồn Frontend tại thư mục gốc workspace (chưa tách thành hai thư mục con `frontend/` và `backend/`):

```text
trang_wed_nha_hang/
├── index.html                        # HTML entry, khai báo SEO meta & nạp 35 họ Google Fonts
├── package.json                      # Khai báo scripts (dev, build, preview) & dependencies
├── package-lock.json                 # Khóa phiên bản cây thư viện npm
├── tsconfig.json                     # Cấu hình TypeScript (ES2020, strict, react-jsx, bundler)
├── tsconfig.tsbuildinfo              # Cache biên dịch tăng dần của `tsc -b`
├── vite.config.ts                    # Cấu hình Vite + React plugin + CSS Modules camelCase
├── dist/                             # Bản build tĩnh đã biên dịch sẵn (code-split chunks)
├── node_modules/                     # Thư viện npm đã cài đặt
├── .idea/                            # Cấu hình IDE JetBrains
├── .dart_tool/                       # Thư mục công cụ trình duyệt cục bộ (không thuộc mã nguồn React)
└── src/                              # Toàn bộ mã nguồn ứng dụng (89 files)
    ├── main.tsx                      # Điểm khởi chạy ReactDOM.createRoot + StrictMode
    ├── App.tsx                       # Cấu hình Providers & toàn bộ hệ thống Router (React.lazy)
    ├── vite-env.d.ts                 # Khai báo kiểu môi trường Vite (`vite/client`)
    ├── styles/
    │   └── reset.css                 # Reset CSS toàn cục & quy tắc `prefers-reduced-motion`
    ├── types/
    │   └── concept.ts                # Interfaces dùng chung: ConceptMeta, DishItem, CartEntry, ReservationRecord...
    ├── data/
    │   └── conceptsCatalog.ts        # Kho ảnh Unsplash (`IMG`) & danh mục 13 concept (`CONCEPTS_META`)
    ├── hooks/
    │   ├── useCartEngine.ts          # Hook giỏ hàng độc lập theo `conceptId` (lưu localStorage)
    │   ├── useReservationEngine.ts   # Hook đặt bàn độc lập theo `conceptId` (lưu localStorage)
    │   ├── useMenuFilter.ts          # Hook lọc món theo danh mục, tag dinh dưỡng/cách nấu & từ khóa 3 ngôn ngữ
    │   └── useDocumentTheme.ts       # Hook đổi document.title, màu nền body, cuộn mượt & quy đổi tiền tệ EUR (€)
    ├── i18n/
    │   ├── I18nContext.tsx           # Engine đa ngôn ngữ (DE / EN / VI) dùng TreeWalker + MutationObserver
    │   ├── dynamicPatterns.ts        # Bộ mẫu biểu thức chính quy dịch chuỗi động (số lượng, giá, thông báo)
    │   └── translationsDeEn.ts       # Từ điển ánh xạ song ngữ Đức - Anh từ gốc tiếng Việt (2.078 dòng)
    ├── components/
    │   ├── reactbits/                # 9 component React Bits OSS + wrapper nội địa hóa & kính lúp món ăn
    │   │   ├── index.tsx             # Barrel export + `LocalizedBlurText` + `DishZoomLens`
    │   │   ├── BlurText/             # Hiệu ứng chữ hiện mờ dần theo từ/ký tự (dùng `motion`)
    │   │   ├── BorderGlow/           # Viền phát sáng theo tọa độ con trỏ
    │   │   ├── ClickSpark/           # Tia sáng bắn ra khi nhấp chuột
    │   │   ├── CountUp/              # Đếm số tăng dần hoạt họa
    │   │   ├── GlareHover/           # Ánh lóa nghiêng trên bề mặt thẻ/ảnh
    │   │   ├── Magnet/               # Nút hút từ tính theo chuột
    │   │   ├── ShinyText/            # Chữ ánh kim quét sáng
    │   │   ├── SpotlightCard/        # Thẻ chiếu sáng tâm điểm theo con trỏ
    │   │   └── StarBorder/           # Viền sao chuyển động quanh nút/thẻ
    │   └── shared/
    │       ├── DemoNavigatorBar.tsx          # Thanh điều hướng nổi kéo-thả để chuyển nhanh giữa 13 concept
    │       ├── DemoNavigatorBar.module.css
    │       ├── LanguageSwitcher.tsx          # Cụm nút chuyển đổi ngôn ngữ DE / EN / VI
    │       ├── LanguageSwitcher.module.css
    │       ├── ConceptSignatureFx.tsx        # Hiệu ứng dùng chung: ScrollProgressRibbon, TiltGlowCard, ConceptReveal...
    │       ├── ConceptSignatureFx.module.css
    │       ├── ReactBitsProFx.tsx            # Bộ hiệu ứng Canvas/3D nội bộ (DottedWaves, SilkAurora, LoupeImage...)
    │       └── ReactBitsProFx.module.css
    ├── pages/
    │   ├── DesignGalleryPage.tsx             # Trang chủ mặc định (/): Phòng trưng bày 13 Concept & Menu 10 trang chức năng
    │   └── DesignGalleryPage.module.css
    ├── trattoria/                            # Hệ thống Flagship 10 trang chức năng đầy đủ (Casa Fiorentina)
    │   ├── types.ts                          # Kiểu dữ liệu riêng: TrattoriaDish, VoucherItem, DraftOrderRecord...
    │   ├── context/
    │   │   └── TrattoriaStore.tsx            # React Context quản lý Cart, Voucher, Draft Orders, Bookings, Member Auth
    │   ├── data/
    │   │   └── trattoriaData.ts              # Thực đơn Ý, danh mục 5 chặng, kho Voucher & ảnh không gian
    │   ├── components/
    │   │   └── TrattoriaLayout.tsx           # Layout dùng chung cho 10 trang (Top Ribbon, Split Header, Mobile Drawer, Toast, Footer)
    │   ├── motion/
    │   │   ├── useReducedMotion.ts           # Hook theo dõi `(prefers-reduced-motion: reduce)`
    │   │   ├── MotionPrimitives.tsx          # ScrollReveal, ParallaxLayer, TuscanMarquee, CulinaryHoverImage, TrattoriaLoader
    │   │   └── MotionPrimitives.module.css
    │   ├── styles/
    │   │   └── TrattoriaTheme.module.css     # Hệ thống token giao diện Tuscan Trattoria dùng chung cho 10 trang
    │   └── pages/
    │       ├── HomePage.tsx & HomePage.module.css
    │       ├── MenuPage.tsx & MenuPage.module.css
    │       ├── FoodDetailPage.tsx & FoodDetailPage.module.css
    │       ├── BookingPage.tsx & BookingPage.module.css
    │       ├── CartPage.tsx & CartPage.module.css
    │       ├── CheckoutPage.tsx & CheckoutPage.module.css
    │       ├── AboutPage.tsx
    │       ├── PromotionPage.tsx
    │       ├── ContactPage.tsx
    │       ├── AccountPage.tsx
    │       └── ExtraPages.module.css         # CSS Module dùng chung cho About, Promotion, Contact, Account
    └── concepts/                             # 13 mẫu Trang chủ Nhà hàng độc lập (mỗi mẫu có TSX + CSS Module riêng)
        ├── 01-luxury-fine-dining/            # LuxuryFineDiningPage.tsx (.module.css)
        ├── 02-modern-minimalist/             # ModernMinimalistPage.tsx (.module.css)
        ├── 03-street-food/                   # StreetFoodPage.tsx (.module.css)
        ├── 04-japanese-korean/               # JapaneseKoreanPage.tsx (.module.css)
        ├── 05-seafood-restaurant/            # SeafoodRestaurantPage.tsx (.module.css)
        ├── 06-italian-restaurant/            # ItalianRestaurantPage.tsx (.module.css)
        ├── 07-tropical-garden/               # TropicalGardenPage.tsx (.module.css)
        ├── 08-vietnamese-heritage/           # VietnameseHeritagePage.tsx (.module.css)
        ├── 09-french-bistro/                 # FrenchBistroPage.tsx (.module.css)
        ├── 10-artisan-steakhouse/            # ArtisanSteakhousePage.tsx (.module.css)
        ├── 11-cantonese-dimsum/              # CantoneseDimsumPage.tsx (.module.css) -> Thực tế đang chứa concept Mexican Fiesta
        ├── 12-artisan-hotpot/                # ArtisanHotpotPage.tsx (.module.css)
        └── 13-rooftop-tapas-lounge/          # RooftopTapasLoungePage.tsx (.module.css)
```

---

## 2. Công Nghệ Frontend Đang Sử Dụng

| Hạng mục | Công nghệ thực tế trong source code | Chi tiết kỹ thuật |
| :--- | :--- | :--- |
| **Core UI Library** | **React 19** (`^19.0.0`) & **React DOM 19** (`^19.0.0`) | Viết 100% bằng Functional Components + Hooks, bọc trong `<React.StrictMode>`. |
| **Ngôn ngữ lập trình** | **TypeScript** (`~5.6.2`) | Bật `strict: true`, `target: "ES2020"`, `jsx: "react-jsx"`, `moduleResolution: "bundler"`. |
| **Bundler & Dev Server** | **Vite 6** (`^6.0.5`) + `@vitejs/plugin-react` (`^4.3.4`) | ESM native (`"type": "module"`). Code-splitting theo từng trang qua `React.lazy()` + `<Suspense>`. |
| **Client Routing** | **React Router DOM v7** (`^7.1.1`) | Sử dụng `BrowserRouter`, `Routes`, `Route`, `Navigate`, `Outlet`, `Link`, `NavLink`, `useParams`, `useNavigate`, `useLocation`. |
| **Styling Architecture** | **CSS Modules** (`*.module.css`) + Vanilla CSS | Cấu hình `localsConvention: 'camelCase'` trong `vite.config.ts`. Không dùng Tailwind, Sass, hay CSS-in-JS. Mỗi concept có file `.module.css` cô lập riêng. |
| **Typography** | **Google Fonts CDN** | Nạp tập trung trong `index.html` gồm 35 họ font hỗ trợ tiếng Việt & châu Âu (`Cormorant Garamond`, `Playfair Display`, `Plus Jakarta Sans`, `Lora`, `Fraunces`, `Philosopher`, `Syne`, `Oswald`, `Baloo 2`...). |
| **Icons** | **Lucide React** (`^0.468.0`) | Icon vector dạng component React nhẹ, đồng nhất. |
| **Animation & Visual FX** | **Motion** (`^12.43.0`), HTML5 Canvas 2D, IntersectionObserver & CSS Keyframes | Kết hợp 9 component React Bits mã nguồn mở (`src/components/reactbits/`), bộ Canvas/3D nội bộ (`ReactBitsProFx.tsx`, `ConceptSignatureFx.tsx`) và `MotionPrimitives.tsx`. Tôn trọng `prefers-reduced-motion`. |
| **State Management** | **React Context API + Custom Hooks** | Không dùng Redux/Zustand. Dùng `I18nProvider` (toàn cục), `TrattoriaProvider` (hệ 10 trang), và `useCartEngine` / `useReservationEngine` (cô lập theo từng `conceptId`). |
| **Đa ngôn ngữ (i18n)** | **Custom DOM-Sync Trilingual Engine** (`src/i18n/`) | Hỗ trợ **Tiếng Đức (`de`)**, **Tiếng Anh (`en`)**, **Tiếng Việt (`vi`)**. Tự động dịch TextNode, thuộc tính (`placeholder`, `title`, `aria-label`, `alt`), thẻ `<option>` và `document.title` qua `TreeWalker` + `MutationObserver`. |
| **Tiền tệ & Định dạng** | **Intl.NumberFormat (`de-DE`, `EUR`)** | Giá gốc trong dữ liệu lưu theo thang số nguyên VND (`>= 1000`), được hàm `formatVnd` / `formatEur` (`useDocumentTheme.ts`) tự động quy đổi sang **Euro (`€`)** theo tỷ giá cố định `1 € = 25.000`. |

---

## 3. Công Nghệ Backend Đang Sử Dụng

- **Hiện trạng thực tế:** **KHÔNG CÓ BACKEND** trong dự án hiện tại.
- Kết quả quét toàn bộ mã nguồn:
  - Không tồn tại thư mục `backend/`, `server/`, hoặc `api/`.
  - Không có bất kỳ lời gọi mạng HTTP/WebSocket nào (`fetch`, `axios`, `XMLHttpRequest`, `WebSocket`, `EventSource` đều bằng `0` kết quả trong `src/`).
  - Không có tệp biến môi trường `.env` kết nối máy chủ từ xa.
- Toàn bộ luồng nghiệp vụ (lọc thực đơn, thêm vào giỏ, tính mã giảm giá, tạo đơn đặt món, đặt bàn, đăng ký/đăng nhập tài khoản thành viên, gửi form liên hệ) được xử lý đồng bộ/mô phỏng trạng thái ngay trên trình duyệt của người dùng.

---

## 4. Database & Cơ Chế Lưu Trữ Hiện Tại

- **Hiện trạng thực tế:** **KHÔNG SỬ DỤNG DATABASE SERVER** (không có PostgreSQL, MySQL, MongoDB, SQLite, Prisma, Supabase hay Firebase).
- Hệ thống lưu trữ dữ liệu theo **2 tầng phía Client**:

### 4.1. Tầng dữ liệu tĩnh trong bộ nhớ (Static TypeScript Data Modules)
1. `src/data/conceptsCatalog.ts`: Lưu URL hình ảnh Unsplash theo chủ đề (`IMG`) và thông tin kiến trúc/bảng màu/typography của 13 mẫu (`CONCEPTS_META`).
2. `src/trattoria/data/trattoriaData.ts`: Lưu danh mục món Ý (`TRATTORIA_CATEGORIES`), danh sách món ăn chi tiết kèm nhóm tùy chọn & gợi ý rượu vang (`TRATTORIA_DISHES`), danh sách voucher (`TRATTORIA_VOUCHERS`) và tư liệu ảnh (`TRATTORIA_MEDIA`).
3. Dữ liệu món ăn cục bộ (`LUXURY_DISHES`, `MINIMAL_DISHES`, `STREET_DISHES`... theo chuẩn `DishItem[]`): Khai báo trực tiếp ở đầu mỗi file `*Page.tsx` trong `src/concepts/`.

### 4.2. Tầng lưu trữ bền vững trên trình duyệt (Web Storage API)

| Cơ chế | Khóa lưu trữ (Storage Key) | Module quản lý | Mục đích lưu trữ |
| :--- | :--- | :--- | :--- |
| `localStorage` | `agy_restaurant_lang_v1` | `src/i18n/I18nContext.tsx` | Ngôn ngữ giao diện người dùng chọn (`de` \| `en` \| `vi`, hỗ trợ ghi đè qua query `?lang=`). |
| `localStorage` | `restaurant_cart_${conceptId}` | `src/hooks/useCartEngine.ts` | Danh sách món trong giỏ hàng riêng biệt cho từng concept độc lập (`CartEntry[]`). |
| `localStorage` | `restaurant_resv_${conceptId}` | `src/hooks/useReservationEngine.ts` | Lịch sử các phiếu đặt bàn riêng biệt cho từng concept độc lập (`ReservationRecord[]`). |
| `localStorage` | `cf_trattoria_cart_v4` | `src/trattoria/context/TrattoriaStore.tsx` | Giỏ hàng dùng chung xuyên suốt 10 trang Casa Fiorentina (`TrattoriaCartItem[]`). |
| `localStorage` | `cf_trattoria_voucher_v4` | `src/trattoria/context/TrattoriaStore.tsx` | Mã giảm giá đang áp dụng cho giỏ hàng Trattoria. |
| `localStorage` | `cf_trattoria_orders_v4` | `src/trattoria/context/TrattoriaStore.tsx` | Lịch sử đơn đặt món đã thanh toán tại trang Checkout (`DraftOrderRecord[]`). |
| `localStorage` | `cf_trattoria_bookings_v4` | `src/trattoria/context/TrattoriaStore.tsx` | Lịch sử đặt bàn của hệ thống Casa Fiorentina (`TrattoriaBookingRecord[]`). |
| `localStorage` | `cf_trattoria_user_v4` | `src/trattoria/context/TrattoriaStore.tsx` | Thông tin hồ sơ thành viên đang đăng nhập (`LocalUserProfile`). |
| `localStorage` | `cf_trattoria_accounts_v4` | `src/trattoria/context/TrattoriaStore.tsx` | Danh sách tài khoản đã đăng ký trên trình duyệt (mật khẩu mã hóa cơ bản qua `btoa(encodeURIComponent(...))`). |
| `sessionStorage` | `demo_nav_bar_pos_v2` | `src/components/shared/DemoNavigatorBar.tsx` | Vị trí tọa độ `(x, y)` sau khi người dùng kéo-thả thanh công cụ chuyển mẫu demo. |

---

## 5. Các Thư Viện Đang Cài Đặt (`package.json`)

### 5.1. Runtime Dependencies (`dependencies`)
| Tên gói | Phiên bản khai báo | Vai trò thực tế trong dự án |
| :--- | :--- | :--- |
| `react` | `^19.0.0` | Thư viện lõi xây dựng giao diện component, state, context, suspense. |
| `react-dom` | `^19.0.0` | Kết xuất cây React ra DOM trình duyệt (`ReactDOM.createRoot`). |
| `react-router-dom` | `^7.1.1` | Điều hướng SPA nhiều trang và nested layout routes. |
| `lucide-react` | `^0.468.0` | Bộ icon SVG dùng xuyên suốt Gallery, Trattoria và 13 Concepts. |
| `motion` | `^12.43.0` | Thư viện hoạt họa (Framer Motion thế hệ mới) phục vụ các component trong `src/components/reactbits/` (như `BlurText`). |

### 5.2. Development Dependencies (`devDependencies`)
| Tên gói | Phiên bản khai báo | Vai trò thực tế trong dự án |
| :--- | :--- | :--- |
| `typescript` | `~5.6.2` | Kiểm tra kiểu tĩnh (`tsc -b` trước khi build). |
| `vite` | `^6.0.5` | Dev server (`port 5173`), bundler production & preview server (`port 4173`). |
| `@vitejs/plugin-react` | `^4.3.4` | Tích hợp Fast Refresh & biên dịch JSX cho Vite. |
| `@types/react` | `^19.0.2` | Định nghĩa kiểu TypeScript cho React 19. |
| `@types/react-dom` | `^19.0.2` | Định nghĩa kiểu TypeScript cho React DOM 19. |

> **Ghi chú quan trọng về Dependency cho hiệu ứng:** Dự án **chưa cài đặt** `gsap`, `three`, `@react-three/fiber`, `@react-three/drei`, hay `ogl`. Do đó, mọi component từ React Bits / React Bits Pro yêu cầu WebGL (`ogl`/`three`) hoặc `gsap` sẽ cần kiểm tra giấy phép và phê duyệt cài thêm dependency trước khi tích hợp.

---

## 6. Hệ Thống Router Hiện Tại (`src/App.tsx`)

Toàn bộ các trang đều được tách gói tải lười (`React.lazy`) bên trong `<Suspense fallback={<PageLoadingFallback />}>`, bọc bởi `<I18nProvider>` và `<TrattoriaProvider>`. Tổng cộng có **27 định nghĩa `<Route>`**:

### 6.1. Nhóm Trang Tổng Quan (Design Gallery)
| Đường dẫn (`path`) | Component / Hành vi | Layout bọc ngoài | Mô tả |
| :--- | :--- | :--- | :--- |
| `/` | `DesignGalleryPage` | Độc lập | Trang mở đầu mặc định: giới thiệu và lọc 13 Concept theo 3 nhóm (`heritage-asia`, `euro-fine`, `modern-grill`) + menu truy cập nhanh 10 trang chức năng. |
| `/gallery` | `<Navigate to="/" replace />` | — | Chuyển hướng bí danh về `/`. |

### 6.2. Nhóm 10 Trang Chức Năng Nhà Hàng Đầy Đủ (`TrattoriaLayout`)
Tất cả 10 route dưới đây dùng chung `<Route element={<TrattoriaLayout />}>` và chia sẻ dữ liệu từ `TrattoriaStore`:

| STT | Đường dẫn (`path`) | Component | Chức năng chính |
| :---: | :--- | :--- | :--- |
| 1 | `/trang-chu` | `HomePage` | Hero vòm đôi Tuscan, băng chữ bếp củi, món đặc trưng, thêm nhanh vào giỏ, câu chuyện & đánh giá. |
| 2 | `/menu` | `MenuPage` | Thực đơn 5 chặng, tìm kiếm không dấu đa ngôn ngữ, lọc danh mục, mức giá, món chay & trạng thái còn/hết món. |
| 3 | `/menu/:slug` | `FoodDetailPage` | Chi tiết món ăn theo `slug`, kính lúp soi ảnh (`DishZoomLens`), chọn nhóm tùy chọn bắt buộc/phụ thêm, ghép rượu vang, ghi chú bếp. |
| 4 | `/booking` | `BookingPage` | Đặt bàn trực tuyến chọn 1 trong 4 khu vực ngồi kèm ảnh minh họa, ngày/khung giờ, số khách, dịp kỷ niệm & xuất phiếu hẹn. |
| 5 | `/cart` | `CartPage` | Giỏ bàn ăn: tăng/giảm số lượng, xóa món, kiểm tra & áp mã ưu đãi (`NONNA2EUR`, `APERITIVO15`...), tính phí đóng gói & tổng cộng. |
| 6 | `/checkout` | `CheckoutPage` | Thanh toán đơn món: tự điền từ hồ sơ thành viên, chọn 3 hình thức nhận món (Giao tận nơi / Tự đến lấy / Phục vụ tại bàn), lưu đơn vào lịch sử. |
| 7 | `/about` | `AboutPage` | Lịch sử nhà hàng từ 1986, lọc thư viện ảnh không gian kèm Lightbox phóng lớn (hỗ trợ phím `Escape`) & đội ngũ đầu bếp. |
| 8 | `/promotions` | `PromotionPage` | Kho mã ưu đãi lọc theo nhóm (`order`, `booking`, `member`), sao chép mã vào clipboard hoặc áp thẳng vào giỏ hàng. |
| 9 | `/contact` | `ContactPage` | Địa chỉ, bản đồ, khung giờ mở cửa và biểu mẫu gửi liên hệ có kiểm tra dữ liệu đầu vào. |
| 10 | `/account` | `AccountPage` | Đăng ký, đăng nhập, đăng xuất, cập nhật hồ sơ thành viên và tra cứu lịch sử đơn đặt món / lịch sử đặt bàn. |

### 6.3. Nhóm 13 Bản Demo Trang Chủ Concept Độc Lập (+ 1 Redirect Tương Thích)
Mỗi trang chạy layout riêng hoàn toàn (không bọc bởi `TrattoriaLayout`), có tích hợp `DemoNavigatorBar`, `useCartEngine(conceptId)`, `useReservationEngine(conceptId)` và `useMenuFilter`:

| STT | Đường dẫn (`path`) | File Component thực tế | Thương hiệu & Phong cách hiện tại |
| :---: | :--- | :--- | :--- |
| 01 | `/demos/01-luxury-fine-dining` | `01-luxury-fine-dining/LuxuryFineDiningPage.tsx` | **L'ÉCLIPSE NOCTURNE** — Luxury Fine Dining (Rèm nhung Curtain, thực đơn chương La Mã, Wine Pairing). |
| 02 | `/demos/02-modern-minimalist` | `02-modern-minimalist/ModernMinimalistPage.tsx` | **KÔMA STUDIO KITCHEN** — Modern Minimalist (Lưới Thụy Sĩ 1px, lọc Kcal/Protein, hóa đơn nhiệt). |
| 03 | `/demos/03-street-food` | `03-street-food/StreetFoodPage.tsx` | **HẺM LỬA ĐÊM** — Street Food Night Zine (Neo-Brutalism, tích điểm mở khóa Trà Tắc 1L). |
| 04 | `/demos/04-japanese-korean` | `04-japanese-korean/JapaneseKoreanPage.tsx` | **SHUN-AN (旬庵)** — Japanese Omakase & Izakaya (Sidebar thẻ gỗ Mokkan dọc, chọn Quầy Hinoki vs Phòng Tatami). |
| 05 | `/demos/05-seafood-restaurant` | `05-seafood-restaurant/SeafoodRestaurantPage.tsx` | **HẢI TRÌNH ĐẠI DƯƠNG** — Ocean Seafood Raw Bar (Gạt ảnh Tươi sống ↔ Đã nấu, tính tiền theo Kg & Sốt). |
| 06 | `/demos/06-italian-restaurant` | `06-italian-restaurant/ItalianRestaurantPage.tsx` | **CASA FIORENTINA** — Tuscan Wood-Oven Pizzeria (Mâm gỗ xoay Pizza 360°, sóng rượu vang). |
| 07 | `/demos/07-tropical-garden` | `07-tropical-garden/TropicalGardenPage.tsx` | **LÁ & SƯƠNG** — Rainforest Botanical Oasis (Đổi 3 hiệu ứng thời tiết Nắng / Mưa / Đom đóm, Panorama Accordion). |
| 08 | `/demos/08-vietnamese-heritage` | `08-vietnamese-heritage/VietnameseHeritagePage.tsx` | **ĐÔNG ĐÔ CỔ QUÁN** — Royal Indochine & Mâm Đồng (Đèn lồng lụa đung đưa, Mâm cơm đồng 5 bát xoay 360°). |
| 09 | `/demos/09-french-bistro` | `09-french-bistro/FrenchBistroPage.tsx` | **CHÉRIE** — Pastel Patisserie & Tea Salon (Xếp bánh vào Hộp quà Macaron 6 ngăn, lồng kính Cloche mở nắp). |
| 10 | `/demos/10-artisan-steakhouse` | `10-artisan-steakhouse/ArtisanSteakhousePage.tsx` | **IRON & EMBER** — Open-Fire Pitmaster Steakhouse (Sidebar thép công nghiệp, cần gạt nhiệt lửa sống 120°C–680°C, 5 mức độ chín). |
| 11 | `/demos/11-mexican-fiesta` | `11-cantonese-dimsum/CantoneseDimsumPage.tsx` | **EL SOL AZTECA** — Mexican Taco & Mezcal Fiesta *(Lưu ý: tên thư mục/file cũ là `11-cantonese-dimsum/CantoneseDimsumPage.tsx` nhưng mã bên trong là nhà hàng Mexico với cờ Papel Picado & nhiệt kế Scoville)*. |
| — | `/demos/11-cantonese-dimsum` | `<Navigate to="/demos/11-mexican-fiesta" replace />` | Redirect giữ tương thích đường dẫn cũ sang `/demos/11-mexican-fiesta`. |
| 12 | `/demos/12-artisan-hotpot` | `12-artisan-hotpot/ArtisanHotpotPage.tsx` | **ĐỈNH HƯƠNG ĐÀI** — Conveyor & Yin-Yang Hotpot (Nồi lẩu Uyên Ương sủi bọt sôi & băng chuyền đĩa nhúng chạy tự động). |
| 13 | `/demos/13-rooftop-tapas-lounge` | `13-rooftop-tapas-lounge/RooftopTapasLoungePage.tsx` | **CIELO 58** — Skyline Vinyl DJ & Mixology (Mâm đĩa than xoay 33-RPM, 12 cột sóng nhạc Equalizer đổi màu Neon). |
| — | `*` | `<Navigate to="/" replace />` | Fallback mọi URL không khớp về trang chủ `/`. |

---

## 7. Phân Tích Chi Tiết Các Module Chính

1. **Module Trưng Bày & Điều Phối (`src/pages/DesignGalleryPage.tsx` & `src/components/shared/DemoNavigatorBar.tsx`)**
   - `DesignGalleryPage` đóng vai trò cổng trung tâm giới thiệu 13 concept kèm bộ lọc 3 nhóm ẩm thực và menu thả xuống dẫn vào 10 trang chức năng Casa Fiorentina (hiển thị cả huy hiệu tổng số món đang có trong giỏ `TrattoriaStore`).
   - `DemoNavigatorBar` là thanh điều hướng nổi có thể thu gọn hoặc kéo-thả tự do quanh màn hình (lưu vị trí vào `sessionStorage`), giúp chuyển tiến/lùi vòng tròn giữa 13 concept, đổi ngôn ngữ trực tiếp và quay về Gallery.

2. **Module Flagship 10 Trang Casa Fiorentina (`src/trattoria/`)**
   - Là một website nhà hàng hoàn chỉnh đa trang có `TrattoriaLayout` riêng, `TrattoriaTheme.module.css` riêng và kho trạng thái tập trung `TrattoriaStore`.
   - Hỗ trợ luồng thương mại điện tử ẩm thực khép kín: Khám phá món → Lọc đa tiêu chí → Xem chi tiết & chọn biến thể/rượu vang → Giỏ hàng & kiểm tra điều kiện Voucher → Thanh toán 3 phương thức nhận món → Lưu lịch sử đơn & đặt bàn vào Tài khoản thành viên.

3. **Module 13 Concept Trang Chủ Độc Lập (`src/concepts/01..13`)**
   - Mỗi concept là một trang đơn (Single-Page Restaurant Experience) tự chứa cấu trúc Header, Hero tương tác đặc trưng, Thực đơn có bộ lọc, Drawer/Modal Giỏ hàng, Form Đặt bàn trực tiếp và Footer riêng biệt.
   - Không phụ thuộc vào `TrattoriaLayout` hay CSS của nhau, nhưng **tái sử dụng chung 4 hooks nền tảng** (`useCartEngine`, `useReservationEngine`, `useMenuFilter`, `useDocumentTheme`) và kiểu dữ liệu `src/types/concept.ts`.

4. **Module Hooks Nghiệp Vụ Dùng Chung (`src/hooks/`)**
   - `useCartEngine(conceptId)`: Quản lý thêm/tăng/giảm/xóa món, hỗ trợ tính giá theo trọng lượng (`weightKg`) và phụ phí chế biến (`extraFee` cho Hải sản), kiểm tra định dạng số điện thoại quốc tế (`0...`, `+84...`, `+49...`) và sinh mã đơn `ORD-...`.
   - `useReservationEngine(conceptId, defaultZone)`: Quản lý form đặt bàn, kiểm tra hợp lệ tên/SĐT/ngày, lưu lịch sử theo từng concept và sinh mã đặt bàn `RSV-...`.
   - `useMenuFilter(dishes, initialCategory)`: Lọc danh sách món theo danh mục, thẻ ăn kiêng/kiểu chế biến và tìm kiếm chuỗi không dấu xuyên suốt cả 3 ngôn ngữ (`VI + DE + EN`).
   - `useDocumentTheme(title, bgColor)`: Cập nhật tiêu đề tab, màu nền `document.body`, cuộn lên đầu trang khi chuyển route và cung cấp bộ quy đổi tiền tệ `formatEur` / `formatVnd`.

5. **Module Đa Ngôn Ngữ Tự Động (`src/i18n/`)**
   - Thiết kế không xâm lấn JSX: Toàn bộ văn bản gốc viết bằng tiếng Việt có dấu chuẩn, khi người dùng chọn `DE` hoặc `EN`, `I18nProvider` tự động duyệt cây DOM (`TreeWalker`) và lắng nghe thay đổi (`MutationObserver`) để dịch tức thì thông qua từ điển `translationsDeEn.ts` (2.078 dòng) kết hợp bộ quy tắc mẫu động `dynamicPatterns.ts` (448 dòng). Hỗ trợ cờ `data-no-i18n="true"` để miễn dịch các thành phần cố định.

6. **Module Hiệu Ứng Tương Tác (`src/components/reactbits/`, `src/components/shared/`, `src/trattoria/motion/`)**
   - Tách bạch rõ nhóm **9 component React Bits OSS chính thức** (`BlurText`, `BorderGlow`, `ClickSpark`, `CountUp`, `GlareHover`, `Magnet`, `ShinyText`, `SpotlightCard`, `StarBorder`) đang dùng trên hệ 10 trang `trattoria` với nhóm **hiệu ứng Canvas/3D tùy biến nội bộ** (`ConceptSignatureFx.tsx`, `ReactBitsProFx.tsx`) đang dùng trên Gallery và 13 trang `concepts`.

---

## 8. Các File Cấu Hình Quan Trọng

| File cấu hình | Đường dẫn | Thiết lập cốt lõi cần lưu ý |
| :--- | :--- | :--- |
| **`package.json`** | `/package.json` | `"type": "module"`; scripts: `"dev": "vite --port 5173"`, `"build": "tsc -b && vite build"`, `"preview": "vite preview --port 4173"`. |
| **`tsconfig.json`** | `/tsconfig.json` | `"target": "ES2020"`, `"moduleResolution": "bundler"`, `"jsx": "react-jsx"`, `"strict": true`, `"noEmit": true`, `"include": ["src"]`. Chưa khai báo path aliases (`@/...`). |
| **`vite.config.ts`** | `/vite.config.ts` | Kích hoạt `@vitejs/plugin-react` và cấu hình CSS Modules `localsConvention: 'camelCase'` (cho phép import class gạch ngang kiểu `styles.topBar`). |
| **`index.html`** | `/index.html` | Ngôn ngữ mặc định `<html lang="vi">`, nạp trước 35 font Google Fonts, mount vào `<div id="root">` từ `/src/main.tsx`. |
| **`src/vite-env.d.ts`** | `/src/vite-env.d.ts` | Tham chiếu `/// <reference types="vite/client" />` để TypeScript nhận diện import `*.module.css` và tài nguyên tĩnh. |
| **`src/styles/reset.css`** | `/src/styles/reset.css` | Thiết lập `box-sizing: border-box`, `scroll-behavior: smooth`, `overflow-x: hidden` trên `body` và vô hiệu hóa chuyển động dài khi hệ điều hành bật `prefers-reduced-motion: reduce`. |

---

## 9. Ghi Nhận Quan Trọng Phục Vụ Lộ Trình 14 Mẫu Website Nhà Hàng Tiếp Theo

Qua đối chiếu thực tế giữa source code hiện có và kiến trúc mục tiêu 14 mẫu (`luxury`, `japanese`, `italian`, `street-food`, `burger`, `seafood`, `vietnamese`, `cyberpunk`, `organic`, `cafe`, `steakhouse`, `korean-bbq`, `glassmorphism`, `rooftop`):

1. **Số lượng & Danh mục mẫu hiện có:**
   - Dự án hiện có **13 mẫu trang đơn** trong `src/concepts/` và **1 hệ thống đa trang (10 trang)** trong `src/trattoria/`.
   - **8 phong cách đã có concept tương ứng trực tiếp:** `luxury` (`01`), `street-food` (`03`), `japanese` (`04`), `seafood` (`05`), `italian` (`06` + `src/trattoria`), `vietnamese` (`08`), `steakhouse` (`10`), `rooftop` (`13`).
   - **2 phong cách có nét gần gũi một phần:** `organic` (gần với `02-modern-minimalist` / `07-tropical-garden`), `cafe` (gần với `09-french-bistro` Patisserie & Tea Salon).
   - **Các phong cách trong danh sách 14 mẫu mục tiêu chưa có thư mục riêng:** `burger`, `cyberpunk`, `korean-bbq` (hiện `04-japanese-korean` mới tập trung vào Japanese Omakase), `glassmorphism`, cùng việc chuẩn hóa `organic` và `cafe`.
2. **Hai hệ thống dữ liệu giỏ hàng/đặt bàn đang song song:**
   - `src/trattoria/` dùng `TrattoriaStore.tsx` (`TrattoriaDish`, `TrattoriaCartItem`, `TrattoriaBookingRecord`).
   - `src/concepts/` dùng `useCartEngine.ts` & `useReservationEngine.ts` (`DishItem`, `CartEntry`, `ReservationRecord`).
   - Khi chuyển sang kiến trúc `shared/{services,api,auth,hooks,models,utils}` cho 14 templates dùng chung (Quy tắc 9), cần hợp nhất hoặc tạo adapter dữ liệu chung mà **không xóa hay làm hỏng các route/chức năng cũ đang chạy** (Quy tắc 3).
3. **Bất đồng bộ đặt tên ở Concept 11:**
   - Thư mục `src/concepts/11-cantonese-dimsum/CantoneseDimsumPage.tsx` thực tế đang render nhà hàng Mexico (`EL SOL AZTECA`) tại route `/demos/11-mexican-fiesta`. Cần lưu ý để tránh nhầm lẫn khi bảo toàn route cũ.
