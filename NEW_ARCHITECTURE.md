# NEW ARCHITECTURE — THIẾT KẾ KIẾN TRÚC NỀN TẢNG 14 WEBSITE NHÀ HÀNG ĐỘC LẬP

> **Ngày thiết kế:** 2026-12-08  
> **Căn cứ đầu vào:** `PROJECT_OVERVIEW.md` · `CURRENT_FEATURE_AUDIT.md` · `BACKEND_API_DATABASE_AUDIT.md`  
> **Trạng thái giai đoạn:** **CHỈ THIẾT KẾ KIẾN TRÚC — CHƯA TRIỂN KHAI CODE — CHỜ PHÊ DUYỆT**  
> **Cam kết công nghệ:** Giữ nguyên 100% stack hiện tại (**React 19 + TypeScript ~5.6.2 + Vite 6 + React Router DOM v7 + CSS Modules `camelCase` + Lucide React + Motion v12 + Engine i18n `DE/EN/VI` + Định dạng `EUR €`**). Không thay đổi framework, không nhân bản Backend/Database, không tạo API giả, không xóa chức năng cũ.

---

## 1. Mục Tiêu & 8 Nguyên Tắc Kiến Trúc Bất Biến

1. **Một Cổng Trưng Bày Tập Trung (`Restaurant Template Gallery`):** Cho phép khám phá, lọc đa tiêu chí, xem trước tương tác đa kích thước màn hình (`TemplatePreview`: Desktop / Tablet / Mobile) và đi vào từng website đầy đủ.
2. **Mười Bốn (14) Website Nhà Hàng Độc Lập Thực Thụ:** Mỗi website là một ứng dụng nhà hàng đa trang hoàn chỉnh (Trang chủ, Thực đơn & Danh mục, Chi tiết món, Đặt bàn, Giỏ hàng & Thanh toán, Khuyến mãi, Đánh giá, Liên hệ, Tài khoản), sở hữu **Route riêng, Layout riêng, Design System riêng, Animation riêng, Responsive riêng**. Tuyệt đối không sao chép 1 khung giao diện rồi đổi màu thành 14 bản (**Quy tắc 6**).
3. **Cô Lập Chéo Tuyệt Đối Giữa Các Template (`Zero Cross-Template Dependency`):** Thư mục `templates/<mẫu-A>` bị cấm tuyệt đối import Layout, Component hay CSS Module từ `templates/<mẫu-B>` hoặc từ `trattoria/components/TrattoriaLayout` (**Quy tắc 8**).
4. **Một Backend & Một Database Đa Thuê Bao Dùng Chung (`Single Multi-Tenant Data Core`):** Mọi dữ liệu của cả 14 nhà hàng được phân vùng logic bằng khóa định danh `templateId` trên **1 cấu trúc lưu trữ duy nhất** và **1 đầu mối Backend duy nhất** — không nhân bản thành 14 Backend hay 14 Database.
5. **Một API Layer & Dịch Vụ Nghiệp Vụ Dùng Chung (`shared/api` + `shared/services`):** Cả 14 website gọi chung một bộ Headless Hooks & Domain Services (**Quy tắc 9**). Khi chưa nối máy chủ Backend thật, hệ thống dùng `LocalStorageAdapter` tường minh; khi nối Backend thật, chỉ cần chuyển cấu hình `HttpApiAdapter` tại một điểm duy nhất — **tuyệt đối không dựng Mock HTTP / API giả** (**Quy tắc 4**).
6. **Một Hệ Thống Xác Thực Thành Viên Dùng Chung (`Unified SSO Authentication`):** Đăng ký hoặc đăng nhập 1 lần duy nhất, phiên thành viên có hiệu lực xuyên suốt Gallery và cả 14 website, đồng thời cô lập chặt lịch sử đơn hàng/đặt bàn theo đúng chủ sở hữu tài khoản.
7. **Bảo Toàn Tương Thích Ngược 100% (`Legacy Zero-Breakage`):** Giữ nguyên toàn bộ **27 route hiện hành** (`/trang-chu`, `/menu`, `/demos/01..13`...) và toàn bộ **10 nhóm khóa `Web Storage` hiện có** (`cf_trattoria_*_v4`, `restaurant_cart_*`, `restaurant_resv_*`, `agy_restaurant_lang_v1`) (**Quy tắc 3 & 5**).
8. **Hiệu Ứng Tiết Chế, Phục Vụ Nghiệp Vụ Thật & Đúng Giấy Phép:** Chỉ chọn 2–3 hiệu ứng đặc trưng/trang phù hợp phong cách ẩm thực từ bộ React Bits OSS sẵn có (`motion@^12.43.0`) và Canvas/CSS Primitives tối ưu `useReducedMotion`, tích hợp trực tiếp vào luồng đặt món/đặt bàn thật.

---

## 2. Sơ Đồ Kiến Trúc Tổng Thể Hệ Thống (4 Phân Tầng)

```mermaid
flowchart TD
    subgraph L1["TẦNG 1: KHỞI TẠO & ĐIỀU PHỐI ỨNG DỤNG (app/ & gallery/)"]
        Providers["AppRootProviders (I18nProvider + SharedAuthProvider + PlatformServiceProvider)"]
        Router["AppRouter (React Router v7 + Route-Level React.lazy Suspense)"]
        Gallery["GalleryPage (/) — Bộ lọc 14 Mẫu & Bảng Điều Hướng"]
        Preview["TemplatePreview (/preview/:templateId) — Khung Xem Trước Desktop / Tablet / Mobile"]
        LegacyRoutes["Bảo Toàn 27 Route Cũ (/trang-chu, /menu/*, /demos/01..13)"]
    end

    subgraph L2["TẦNG 2: 14 WEBSITE NHÀ HÀNG ĐỘC LẬP (templates/* — Cô lập Layout, CSS Modules, Motion, Responsive)"]
        T01["01. luxury (/templates/luxury/*)"]
        T02["02. japanese (/templates/japanese/*)"]
        T03["03. italian (/templates/italian/*)"]
        T04["04. street-food (/templates/street-food/*)"]
        T05["05. burger (/templates/burger/*)"]
        T06["06. seafood (/templates/seafood/*)"]
        T07["07. vietnamese (/templates/vietnamese/*)"]
        T08["08. cyberpunk (/templates/cyberpunk/*)"]
        T09["09. organic (/templates/organic/*)"]
        T10["10. cafe (/templates/cafe/*)"]
        T11["11. steakhouse (/templates/steakhouse/*)"]
        T12["12. korean-bbq (/templates/korean-bbq/*)"]
        T13["13. glassmorphism (/templates/glassmorphism/*)"]
        T14["14. rooftop (/templates/rooftop/*)"]
    end

    subgraph L3["TẦNG 3: SHARED CORE LAYER DÙNG CHUNG (shared/)"]
        SharedAuth["shared/auth — Unified Auth Context & Member Session (1 Đăng nhập cho 14 Website)"]
        SharedHooks["shared/hooks — useTemplateMenu, useTemplateCart, useTemplateBooking, useVouchers, useReviews"]
        SharedServices["shared/services — Menu, Cart, Order, Booking, Voucher, Review, Contact Services"]
        SharedApi["shared/api — Unified DataTransportAdapter & Typed Domain Contracts"]
        SharedModels["shared/models & shared/utils — Domain Interfaces, EUR Currency, i18n Bridge, Validators"]
    end

    subgraph L4["TẦNG 4: MỘT BACKEND & MỘT DATABASE ĐA THUÊ BAO DÙNG CHUNG (Multi-Tenant by templateId)"]
        RealBackend["Backend Hiện Hữu / Tích Hợp Thật (backend/ — Bảo toàn 100%, kích hoạt khi có VITE_API_BASE_URL)"]
        LocalStore["Unified Client Storage Engine (Web Storage tương thích ngược cf_trattoria_*_v4 & restaurant_*)"]
        SingleDB[("1 Cơ Sở Dữ Liệu Dùng Chung (Phân vùng dữ liệu nhà hàng theo khóa templateId + Bảng User chung)")]
    end

    Providers --> Router
    Router --> Gallery
    Router --> Preview
    Router --> LegacyRoutes
    Gallery --> Preview
    Preview --> L2
    Router --> L2

    T01 & T02 & T03 & T04 & T05 & T06 & T07 --> SharedHooks
    T08 & T09 & T10 & T11 & T12 & T13 & T14 --> SharedHooks
    T01 & T02 & T03 & T04 & T05 & T06 & T07 --> SharedAuth
    T08 & T09 & T10 & T11 & T12 & T13 & T14 --> SharedAuth
    LegacyRoutes --> SharedServices

    SharedHooks --> SharedServices
    SharedAuth --> SharedApi
    SharedServices --> SharedModels
    SharedServices --> SharedApi
    SharedApi -->|"Chế độ nối Backend thật (REST HTTP)"| RealBackend
    SharedApi -->|"Chế độ Client độc lập (Không Fake API)"| LocalStore
    RealBackend --> SingleDB
    LocalStore -.->|"Cùng 1 Schema Đa Thuê Bao"| SingleDB
```

---

## 3. Thiết Kế Cấu Trúc Thư Mục Chuẩn Hóa

### 3.1. Sơ Đồ Cây Thư Mục Kiến Trúc Đầy Đủ

Thiết kế tuân thủ chính xác cây thư mục chuẩn đã định hướng, đồng thời giữ tương thích với các thư mục cũ đang chạy ổn định:

```text
restaurant-platform/ (Gốc Workspace hiện tại: /Users/aigen/Downloads/trang_wed_nha_hang)
│
├── index.html                           # Giữ nguyên nạp 35 Google Fonts & entry /src/main.tsx
├── package.json                         # Giữ nguyên dependencies (React 19, Router v7, Motion 12, Lucide)
├── tsconfig.json                        # Giữ nguyên cấu hình TypeScript strict
├── vite.config.ts                       # Giữ nguyên Vite 6 + CSS Modules camelCase
│
├── src/                                 # (Tương ứng nhánh frontend/src/ trong sơ đồ logic)
│   ├── main.tsx                         # Điểm khởi chạy gốc
│   ├── App.tsx                          # Ủy quyền sang app/providers & app/router/AppRouter
│   │
│   ├── app/                             # 1. ĐIỀU PHỐI ỨNG DỤNG CẤP NỀN TẢNG
│   │   ├── router/
│   │   │   ├── AppRouter.tsx            # Định tuyến tổng: Gallery + Preview + 14 Templates + 27 Legacy Routes
│   │   │   └── templateRoutesConfig.ts  # Khai báo lazy-loader độc lập cho từng template trong 14 mẫu
│   │   └── layouts/
│   │       ├── PlatformShell.tsx        # Khung nền tảng tối giản (chỉ gắn Floating Gallery Switcher & Toast)
│   │       └── RouteSuspenseFallback.tsx# Fallback tải trang trung tính theo bảng màu của từng template
│   │
│   ├── gallery/                         # 2. RESTAURANT TEMPLATE GALLERY
│   │   ├── GalleryPage/
│   │   │   ├── GalleryPage.tsx          # Trang chủ Gallery 14 mẫu: Lọc phong cách, tìm kiếm, trạng thái giỏ/user
│   │   │   └── GalleryPage.module.css
│   │   └── TemplatePreview/
│   │       ├── TemplatePreview.tsx      # Chế độ xem trước Desktop/Tablet/Mobile + thông số Design System
│   │       └── TemplatePreview.module.css
│   │
│   ├── templates/                       # 3. MƯỜI BỐN (14) WEBSITE NHÀ HÀNG ĐỘC LẬP HOÀN TOÀN
│   │   ├── luxury/                      # Mẫu 01 — L'Éclipse Nocturne (Michelin Degustation)
│   │   ├── japanese/                    # Mẫu 02 — Shun-An (Omakase & Hinoki Counter)
│   │   ├── italian/                     # Mẫu 03 — Casa Fiorentina (Tuscan Wood-Oven Trattoria)
│   │   ├── street-food/                 # Mẫu 04 — Hẻm Lửa Đêm (Neo-Brutalist Night Market)
│   │   ├── burger/                      # Mẫu 05 — Smash & Stack Diner (American Craft Smash-Burger)
│   │   ├── seafood/                     # Mẫu 06 — Hải Trình Đại Dương (Live Tank & Ocean Raw Bar)
│   │   ├── vietnamese/                  # Mẫu 07 — Đông Đô Cổ Quán (Royal Indochine & Mâm Đồng)
│   │   ├── cyberpunk/                   # Mẫu 08 — Neo-Tokyo Ramen 2099 (Holo-Terminal Cyber Izakaya)
│   │   ├── organic/                     # Mẫu 09 — Lá & Mầm (Farm-to-Table Botanical Kitchen)
│   │   ├── cafe/                        # Mẫu 10 — Atelier Roastery & Pâtisserie (Specialty Coffee & Bakery)
│   │   ├── steakhouse/                  # Mẫu 11 — Iron & Ember (Live-Fire Pitmaster Steakhouse)
│   │   ├── korean-bbq/                  # Mẫu 12 — Hwaro Seoul (Charcoal Tabletop Grill & Banchan)
│   │   ├── glassmorphism/               # Mẫu 13 — Aether Prism Lounge (Spatial Frosted-Glass Gastronomy)
│   │   └── rooftop/                     # Mẫu 14 — Cielo 58 (Skyline Vinyl Mixology & Tapas)
│   │
│   ├── shared/                          # 4. TẦNG DỊCH VỤ, API, AUTH & HẠ TẦNG DÙNG CHUNG
│   │   ├── models/                      # Schema TypeScript thống nhất (TemplateId, MenuDish, Order, Booking, User...)
│   │   ├── api/                         # 1 API Layer duy nhất (Contracts + HttpAdapter / LocalPersistenceAdapter)
│   │   ├── auth/                        # 1 Authentication duy nhất (SharedAuthProvider, useAuth, ownership filter)
│   │   ├── services/                    # 8 Domain Services (menu, cart, order, booking, voucher, review, contact, registry)
│   │   ├── hooks/                       # Headless Hooks cho 14 templates (useTemplateCart, useTemplateBooking...)
│   │   ├── components/                  # Chỉ chứa Headless/Utility primitives (LanguageSwitcher, ReactBits OSS, ErrorBoundary)
│   │   └── utils/                       # Tiền tệ EUR, ngày giờ địa phương getLocalTodayIso, validators Email/SĐT
│   │
│   ├── i18n/                            # Giữ nguyên & mở rộng từ điển dịch tự động DE / EN / VI
│   ├── trattoria/                       # Bảo toàn nguyên vẹn hệ 10 trang cũ (Quy tắc 3)
│   └── concepts/                        # Bảo toàn nguyên vẹn 13 route demo cũ /demos/01..13 (Quy tắc 3)
│
└── backend/                             # (Nếu tồn tại ở cấp dự án mẹ: Bảo toàn nguyên vẹn — KHÔNG chỉnh sửa)
```

### 3.2. Cấu Trúc Chuẩn Bên Trong Mỗi Thư Mục `templates/<slug>/`

Để đảm bảo **mỗi mẫu là một website độc lập** có Layout, Design System, Animation, Route và Responsive riêng mà không phụ thuộc sang mẫu khác:

```text
src/templates/<slug>/                    # Ví dụ: src/templates/burger/
├── index.tsx                            # Điểm nhập lazy-load duy nhất của website này (export <BurgerWebsite />)
├── routes.tsx                           # Định nghĩa các route con riêng của website (/menu, /booking, /cart, /checkout...)
├── design/
│   └── BurgerTheme.module.css           # Design System cô lập: CSS Variables (--bg, --accent, --font-*, --radius), Breakpoints riêng
├── layout/
│   ├── BurgerLayout.tsx                 # Header riêng, Navigation riêng, Mobile Nav riêng, Cart Trigger & Footer riêng
│   └── BurgerLayout.module.css
├── motion/
│   └── BurgerMotion.tsx                 # Cấu hình 2–3 hiệu ứng đặc trưng riêng của nhà hàng (tôn trọng useReducedMotion)
├── data/
│   └── burgerCatalog.ts                 # Danh mục món, nhóm tùy chọn, khu vực bàn, voucher & đánh giá gốc của nhà hàng
└── pages/                               # Bộ trang chức năng hoàn chỉnh dùng Layout & Design System riêng + Shared Hooks
    ├── HomeView.tsx                     # Trang chủ + Tương tác đặc trưng riêng của phong cách ẩm thực
    ├── MenuView.tsx                     # Thực đơn, Danh mục & Bộ lọc đa tiêu chí
    ├── DishDetailView.tsx               # Chi tiết món ăn, Tùy chọn biến thể, Cảnh báo dị ứng
    ├── BookingView.tsx                  # Đặt bàn theo không gian đặc thù & kiểm tra sức chứa thật
    ├── CartCheckoutView.tsx             # Giỏ hàng, Áp mã Khuyến mãi & Thanh toán 3 hình thức
    ├── PromotionsView.tsx               # Chương trình ưu đãi & Kho Voucher của nhà hàng
    ├── ReviewsContactView.tsx           # Đánh giá thực khách (gửi & lưu thật) + Form Liên hệ & Giờ mở cửa
    └── AccountView.tsx                  # Hồ sơ thành viên SSO & Lịch sử đơn/đặt bàn của khách
```

---

## 4. Thiết Kế Chi Tiết Tầng Dùng Chung: Backend, Database, API Layer & Authentication

### 4.1. Một Backend Dùng Chung & Một API Layer Dùng Chung (`shared/api/`)

Tuân thủ **Quy tắc 4 (*Không tạo API giả để thay thế API thật*)** và yêu cầu **Không nhân bản Backend**:

```mermaid
sequenceDiagram
    participant UI as "Template UI (1 trong 14 Website)"
    participant Hook as "shared/hooks (VD: useTemplateBooking)"
    participant Svc as "shared/services (bookingService)"
    participant Api as "shared/api (UnifiedApiClient)"
    participant Mode as "Transport Adapter Selector"
    participant Backend as "1 Shared Backend (REST /api/v1/restaurants/:templateId/*)"
    participant Storage as "1 Shared Local Storage Engine (Web Storage)"

    UI->>Hook: Gửi yêu cầu Đặt bàn / Đặt món (kèm templateId)
    Hook->>Svc: Kiểm tra nghiệp vụ (ngày địa phương, sức chứa bàn, tồn kho, voucher)
    alt Dữ liệu không hợp lệ
        Svc-->>UI: Trả về lỗi kiểm tra rõ ràng (không gọi tầng lưu trữ)
    else Dữ liệu hợp lệ
        Svc->>Api: createBooking(templateId, validatedPayload, currentUserEmail)
        Api->>Mode: Kiểm tra cấu hình VITE_API_BASE_URL
        alt Đã kết nối Backend thật
            Mode->>Backend: HTTP Request chuẩn tới 1 Backend duy nhất (partition: templateId)
            Backend-->>Api: JSON Response chuẩn
        else Chưa có máy chủ Backend (Chế độ hiện tại)
            Mode->>Storage: Ghi trực tiếp vào Unified Storage Schema (tường minh, không giả lập HTTP)
            Storage-->>Api: Bản ghi đã lưu bền vững
        end
        Api-->>Hook: Trả về bản ghi chuẩn hóa
        Hook-->>UI: Cập nhật trạng thái giao diện tức thì
    end
```

- **Hợp đồng API thống nhất (`shared/api/contracts.ts`):** Mọi truy xuất cho cả 14 website đi qua **1 bộ hợp đồng duy nhất** có tham số phân vùng `templateId: TemplateId`:
  1. `authContract`: `login`, `register`, `logout`, `getCurrentSession`, `updateProfile`, `changePassword`.
  2. `menuContract`: `getCategories(templateId)`, `getDishes(templateId, filter)`, `getDishBySlug(templateId, slug)`.
  3. `cartContract`: `getCart(templateId)`, `upsertItem(templateId, item)`, `updateItemQty(templateId, lineKey, delta)`, `clearCart(templateId)`.
  4. `voucherContract`: `getVouchers(templateId)`, `validateVoucher(templateId, code, cartSnapshot, userSession)`.
  5. `orderContract`: `createOrder(templateId, payload)`, `getUserOrders(userEmail, templateId?)`, `cancelDraftOrder(orderId, userEmail)`.
  6. `bookingContract`: `getSeatingZones(templateId)`, `getSlotAvailability(templateId, date, zoneId)`, `createBooking(templateId, payload)`, `getUserBookings(userEmail, templateId?)`, `cancelBooking(bookingRef, userEmail)`.
  7. `reviewContract`: `getReviews(templateId, dishId?)`, `createReview(templateId, payload)`.
  8. `contactContract`: `submitInquiry(templateId, payload)`.

### 4.2. Một Database / Lược Đồ Dữ Liệu Đa Thuê Bao Dùng Chung (`shared/models/`)

Tuân thủ **Quy tắc 5 (*Không tự ý thay đổi Database Schema*)**:
- Không nhân bản 14 cơ sở dữ liệu riêng lẻ.
- Toàn bộ **10 nhóm khóa `Web Storage` cũ** (`cf_trattoria_*_v4`, `restaurant_cart_*`, `restaurant_resv_*`, `agy_restaurant_lang_v1`, `demo_nav_bar_pos_v2`) được giữ nguyên cấu trúc đọc/ghi để hệ thống cũ không mất dữ liệu.
- Mô hình dữ liệu thống nhất quản lý tập trung toàn bộ 14 nhà hàng bằng khóa phân vùng `templateId` và đóng toàn bộ các điểm khuyết khóa ngoại đã phát hiện ở `BACKEND_API_DATABASE_AUDIT.md`:

```mermaid
erDiagram
    SHARED_USER_ACCOUNT ||--o{ UNIFIED_ORDER : "owns via ownerEmail"
    SHARED_USER_ACCOUNT ||--o{ UNIFIED_BOOKING : "owns via ownerEmail"
    SHARED_USER_ACCOUNT ||--o{ UNIFIED_REVIEW : "authors via authorEmail"

    RESTAURANT_TEMPLATE ||--|{ MENU_CATEGORY : "has by templateId"
    RESTAURANT_TEMPLATE ||--|{ MENU_DISH : "serves by templateId"
    RESTAURANT_TEMPLATE ||--|{ SEATING_ZONE : "configures by templateId"
    RESTAURANT_TEMPLATE ||--o{ VOUCHER_RULE : "offers (templateId or GLOBAL)"
    RESTAURANT_TEMPLATE ||--o{ TEMPLATE_CART : "isolates cart by templateId"
    RESTAURANT_TEMPLATE ||--o{ UNIFIED_ORDER : "receives by templateId"
    RESTAURANT_TEMPLATE ||--o{ UNIFIED_BOOKING : "schedules by templateId"
    RESTAURANT_TEMPLATE ||--o{ UNIFIED_REVIEW : "collects by templateId"
    RESTAURANT_TEMPLATE ||--o{ CONTACT_INQUIRY : "receives by templateId"

    MENU_CATEGORY ||--o{ MENU_DISH : "categorizes"
    MENU_DISH ||--o{ TEMPLATE_CART : "snapshot item"
    SEATING_ZONE ||--o{ UNIFIED_BOOKING : "validates minGuests..maxGuests"
    UNIFIED_BOOKING |o--o{ UNIFIED_ORDER : "links dine_in_table via bookingRef"
    VOUCHER_RULE |o--o{ UNIFIED_ORDER : "applies discount via voucherCode"
```

### 4.3. Một Hệ Thống Authentication Dùng Chung (`shared/auth/`)

- **Single Sign-On (SSO) xuyên suốt 14 Website:**
  - `SharedAuthProvider` bọc ở gốc ứng dụng (`App.tsx`), dùng chung kho tài khoản tương thích ngược với `cf_trattoria_accounts_v4` và phiên `cf_trattoria_user_v4`.
  - Khách hàng đăng ký/đăng nhập tại `Gallery`, tại `templates/luxury/account`, hay tại `templates/korean-bbq/account` đều sử dụng **cùng một danh tính thành viên duy nhất**.
- **Khắc phục triệt để các lỗi kiểm toán Nhóm 2 & Nhóm 3:**
  1. **Cô lập quyền sở hữu dữ liệu:** Khi truy vấn lịch sử đơn hàng và đặt bàn trong trang Tài khoản, `orderService` và `bookingService` chỉ trả về các bản ghi khớp `ownerEmail === currentUser.email` (ngăn chặn hoàn toàn việc User B thấy đơn của User A trên cùng trình duyệt).
  2. **Hoàn thiện luồng xác thực:** Bổ sung kiểm tra *Xác nhận lại mật khẩu* khi đăng ký, chức năng *Đổi mật khẩu* trong hồ sơ, và tự động đồng bộ thông tin `user` sang biểu mẫu Đặt hàng / Đặt bàn của cả 14 nhà hàng.

### 4.4. Xử Lý Triệt Để Các Lỗi Nghiệp Vụ Cũ Ngay Tại Tầng `shared/services/`

| Lỗi đã phát hiện ở `CURRENT_FEATURE_AUDIT.md` | Giải pháp kiến trúc tại `shared/services/` (Áp dụng đồng nhất cho cả 14 Website) |
| :--- | :--- |
| Đặt bàn được vào **ngày trong quá khứ** & lệch múi giờ UTC trên 13 Concept | Chuẩn hóa hàm `getLocalTodayIso()` trong `shared/utils/dateUtils.ts`; `bookingService` bắt buộc kiểm tra `date >= localToday` và mọi `<input type="date">` gắn `min={localToday}`. |
| Đặt số khách vượt sức chứa khu vực bàn & giờ `20:00` bị khóa cứng giả | Mỗi `SeatingZone` khai báo rõ `minGuests`, `maxGuests`, `tablesPerSlot`. `bookingService` chặn số khách nằm ngoài `[minGuests, maxGuests]` và tính trạng thái hết bàn thực tế dựa trên số phiếu đã đặt của đúng ngày/khung giờ đó. |
| Tính phí hộp đóng gói mang về (`0,60 €`) cho cả đơn **Ăn tại bàn (`dine_in_table`)** | `orderService.calculateTotals()` chỉ tính `packagingFee` khi `fulfillmentType` là `'delivery'` hoặc `'pickup'`; tự động đặt `packagingFee = 0` khi `'dine_in_table'`. |
| Nút thêm nhanh bỏ qua tùy chọn bắt buộc & đặt lố `remainingPortions` | `menuService` tự động gán lựa chọn mặc định hợp lệ đầu tiên cho nhóm `required` khi thêm nhanh, đồng thời `cartService` kiểm tra tổng số lượng trong giỏ không vượt `remainingPortions`. |
| Mã `APERITIVO15` không kiểm tra danh mục món; mã `member` không kiểm tra đăng nhập | `voucherService` kiểm tra đầy đủ `requiredCategories` / `minMatchingItems` và cờ `requiresAuth: true`. |
| Đánh giá chỉ là thẻ tĩnh & Form Liên hệ hủy dữ liệu sau `setTimeout` | `reviewService` và `contactService` kiểm tra chặt dữ liệu đầu vào (Regex Email/SĐT chuẩn) và lưu bền vững theo `templateId`, cập nhật điểm sao trung bình động ngay trên giao diện. |

---

## 5. Kiến Trúc Định Tuyến Đa Tầng (`app/router/`) & Bảo Toàn Route Cũ

```mermaid
flowchart LR
    Root["BrowserRouter (AppRouter.tsx)"]

    Root --> R_Gallery["/ -> GalleryPage (14 Templates Showcase)"]
    Root --> R_Preview["/preview/:templateId -> TemplatePreview (Viewport Switcher)"]

    Root --> R_Templates["/templates/:templateId/* (14 Lazy-Loaded Independent Websites)"]
    R_Templates --> Sub1["index -> HomeView (Layout & Hero riêng)"]
    R_Templates --> Sub2["menu -> MenuView (Danh mục & Bộ lọc)"]
    R_Templates --> Sub3["menu/:dishSlug -> DishDetailView"]
    R_Templates --> Sub4["booking -> BookingView"]
    R_Templates --> Sub5["cart & checkout -> CartCheckoutView"]
    R_Templates --> Sub6["promotions -> PromotionsView"]
    R_Templates --> Sub7["reviews & contact -> ReviewsContactView"]
    R_Templates --> Sub8["account -> AccountView (Shared SSO)"]

    Root --> R_Legacy1["/trang-chu, /menu, /booking, /cart... -> Bảo toàn hệ 10 trang Trattoria cũ"]
    Root --> R_Legacy2["/demos/01-* .. /demos/13-* -> Bảo toàn 13 trang Concept cũ"]
```

- **Chiến lược Code-Splitting tối ưu tải trang:**
  - Mỗi website trong 14 mẫu được nạp bằng `React.lazy(() => import('../../templates/<slug>'))`.
  - Khi người dùng truy cập `/templates/japanese/menu`, trình duyệt **chỉ tải bundle JS và CSS Module của riêng `japanese` + `shared`**, hoàn toàn không tải mã nguồn hay CSS của 13 mẫu còn lại.

---

## 6. Ma Trận Thiết Kế Độc Bản Cho 14 Website Nhà Hàng (Chống Sao Chép Đổi Màu — Quy Tắc 6)

Mỗi website dưới đây sử dụng **khung Layout khác nhau, hệ lưới không gian khác nhau, cặp Font khác nhau** (tất cả font đều đã có sẵn trong `index.html`, không phát sinh tải mới), **tương tác đặc trưng khác nhau** và **chiến lược Responsive riêng**:

| # | Mã Template & Route gốc | Thương hiệu & Phong cách ẩm thực | Cấu trúc Layout riêng (`layout/`) | Design System riêng (Palette & Fonts) | Animation & Tương tác nghiệp vụ riêng (`motion/`) | Chiến lược Responsive riêng |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| **01** | **`luxury`**<br>`/templates/luxury/*` | **L'ÉCLIPSE NOCTURNE**<br>Michelin Tasting & Wine Cellar | **Editorial Curtain Shell:** Top bar tối giản + Rèm nhung toàn màn hình (Full-screen Curtain Nav) + Trình bày thực đơn theo Chương hồi La Mã dọc & Bảng Concierge bên cạnh. | Nền Đen Obsidian `#0B0B0C`, Vàng Champagne `#C9A96E`, Đỏ Bordeaux `#4A1C24`.<br>Font: `Cormorant Garamond` + `Be Vietnam Pro` + `Playfair Display`. | `LocalizedBlurText` mở chương hồi, `ShinyText` ánh kim tiết chế trên nhãn Course, chọn gói Wine Pairing tính thẳng vào thực đơn nếm thử. | Mobile thu gọn thành thanh kim loại mảnh trên đỉnh + Rèm điều hướng chạm mở toàn màn hình & thanh giữ bàn cố định đáy. |
| **02** | **`japanese`**<br>`/templates/japanese/*` | **SHUN-AN (旬庵)**<br>Omakase & Hinoki Counter | **Vertical Mokkan Left-Rail:** Thanh điều hướng thẻ gỗ dọc cố định bên trái (không có top navbar truyền thống) + Lưới Bento tỉ lệ chiếu Tatami bất đối xứng bên phải. | Nền Giấy Washi `#F5F0E6`, Gỗ Hinoki `#EBE3D3`, Đỏ Con Dấu Hanko `#B8332A`, Chàm `#22303F`.<br>Font: `Noto Serif Display` + `Noto Sans` + `Spectral`. | Hiệu ứng mở màn rèm Noren mềm theo cuộn (`ScrollReveal`), chọn trực quan sơ đồ ghế *Quầy Gỗ Hinoki 8 ghế* vs *Phòng Tatami riêng*. | Tablet/Mobile chuyển thanh thẻ gỗ dọc bên trái thành dải cuộn ngang Noren trên đỉnh + khay đặt Omakase trượt từ dưới. |
| **03** | **`italian`**<br>`/templates/italian/*` | **CASA FIORENTINA**<br>Tuscan Wood-Oven Trattoria | **Symmetric Crest Split-Header:** Huy hiệu gia tộc ở chính giữa chia đôi 2 nhánh điều hướng Trái/Phải + Khung ảnh vòm đôi Archway & diềm khăn kẻ Trattoria. | Nền Kem Bột Ủ `#F7F1E5`, Đỏ Đất Nung Terracotta `#A8442A`, Xanh Ô-liu `#4A5D3F`, Đỏ Vang `#5E1924`.<br>Font: `Lora` + `Source Sans 3` + `Newsreader`. | `GlareHover` dịu trên thẻ ảnh món đôi, kính lúp `DishZoomLens` soi thớ mì/đế bánh củi, bàn chọn kết hợp sợi mì tươi & rượu vang Ý. | Mobile dùng ngăn kéo bên trái (Side Drawer) kèm huy hiệu thu gọn giữa đỉnh & thanh CTA đặt món ghim đáy ở trang chi tiết. |
| **04** | **`street-food`**<br>`/templates/street-food/*` | **HẺM LỬA ĐÊM**<br>Night Market Zine & Skewers | **Neo-Brutalist Poster & Bottom Pill Dock:** Header tem dán nghiêng nhẹ + Lưới Bento Collage viền đen dày `3px` bóng cứng `6px 6px 0` + Thanh điều hướng viên thuốc nổi dưới đáy màn hình. | Nền Vàng Kem `#FFFDF5`, Đỏ Ớt `#FF3B1D`, Vàng Chanh `#FFD600`, Xanh Chanh Điện `#B8FF01`, Mực `#111111`.<br>Font: `Paytone One` + `Space Grotesk` + `Lexend`. | Phản hồi nút nhấn cơ học lò xo Brutalist + `ClickSpark` khi chốt xiên nướng + Thanh tiến trình gamification tự mở khóa quà tặng *Trà Tắc 1L* trong giỏ. | Thiết kế ưu tiên ngón cái (Thumb-zone First): Thanh Pill Dock nổi dưới đáy luôn nằm vừa tầm chạm 1 tay trên điện thoại. |
| **05** | **`burger`**<br>`/templates/burger/*` *(Mới)* | **SMASH & STACK DINER**<br>American Craft Smash-Burger | **Retro-Modern Order Board Layout:** Thanh bảng thực đơn kiểu Diner Marquee phía trên + Bố cục 2 cột tương tác: Cột trái *Khay Xếp Tầng Burger Trực Quan*, Cột phải *Thực Đơn Combo & Shake*. | Nền Trắng Sữa Diner `#FFF8EE`, Đỏ Ketchup `#D92B2B`, Vàng Mustard `#F59E0B`, Đen Than Vỉ Nướng `#18181B`.<br>Font: `Archivo` + `Plus Jakarta Sans` + `JetBrains Mono`. | **Tương tác xếp lớp Burger thật** (chọn 1/2/3 miếng bò Smash, phô mai Cheddar, thịt xông khói, sốt đặc biệt) cập nhật chiều cao chồng bánh, `kcal` & giá giỏ hàng tức thì + `CountUp`. | Mobile gộp Khay Xếp Burger thành thanh Accordion ghim gọn phía trên danh sách combo kèm nút *"Chốt Combo"* cỡ lớn `52px`. |
| **06** | **`seafood`**<br>`/templates/seafood/*` | **HẢI TRÌNH ĐẠI DƯƠNG**<br>Ocean Raw Bar & Live Tank | **Dual-Tier Maritime Ticker & Market Grid:** Tầng trên là bảng điện tử báo tàu cá cập bến trong ngày + Tầng điều hướng cảng biển + Bảng lưới bể hải sản tính tiền trực tiếp theo cân nặng. | Nền Xanh Băng Biển `#F2F8FB`, Xanh Hải Quân `#0A2239`, Ngọc Biển `#2EC4B6`, Đỏ San Hô `#E85D3F`.<br>Font: `Playfair Display` + `Manrope` + `IBM Plex Mono`. | Nút gạt chuyển góc nhìn **Tươi sống tại bể ↔ Đã chế biến** + Bộ tính tiền trực tiếp theo số `Kg` (`0.5kg – 3.0kg`) & cách nấu (Hấp sả / Nướng phô mai / Rang muối) đẩy thẳng vào giỏ. | Bảng thời giá bể hải sản tự động chuyển từ bảng ngang sang thẻ xếp lớp có thanh trượt chọn số `Kg` cảm ứng thân thiện trên di động. |
| **07** | **`vietnamese`**<br>`/templates/vietnamese/*` | **ĐÔNG ĐÔ CỔ QUÁN**<br>Royal Indochine & Mâm Cơm Việt | **Indochine Veranda Frame:** Khung viền họa tiết gạch bông Đông Dương + Mái hiên đèn lồng thanh lịch + Tâm điểm **Mâm Đồng Hội Tụ 3 Miền (Bắc – Trung – Nam)** kết hợp danh mục thực đơn gia truyền. | Nền Xanh Ngọc Khổng Tước `#07231E`, Bề mặt `#0E352E`, Vàng Sơn Thếp `#DFB15B`, Đỏ Son `#B82925`, Chữ Ngà `#F9F3E3`.<br>Font: `Philosopher` + `Mulish` + `Spectral`. | Bàn xoay chọn món theo 3 miền Bắc – Trung – Nam trên Mâm Đồng + Hiệu ứng lật thẻ thực đơn giấy dó mượt mà, tự động gợi ý mâm cơm gia đình theo số người đặt bàn. | Trên Mobile, Mâm Đồng chuyển thành vòng chọn miền vuốt ngang gọn gàng, danh sách món xếp dạng thẻ dọc chữ lớn dễ đọc cho thực khách gia đình đa thế hệ. |
| **08** | **`cyberpunk`**<br>`/templates/cyberpunk/*` *(Mới)* | **NEO-TOKYO RAMEN 2099**<br>Cyber-Izakaya & Holo-Noodle Bar | **HUD Command Terminal Shell:** Khung giao diện vát góc `clip-path` đa giác kiểu trạm đêm Neo-Tokyo + Thanh trạng thái hệ thống bếp tự động + Ngăn giỏ hàng dạng *Data Cartridge* bên phải. | Nền Đêm Đô Thị `#060714`, Bề mặt `#0E1129`, Xanh Cyan Điện `#00F0FF`, Hồng Neon Magenta `#FF2A85`, Vàng Cảnh Báo `#FCEE0A`.<br>Font: `Syne` + `Space Grotesk` + `JetBrains Mono`. | `BorderGlow` & `StarBorder` phát sáng quanh thẻ món đặc biệt, bộ tùy biến tô Ramen điện tử (độ cứng sợi mì, độ đậm nước hầm Tonkotsu, mức dầu ớt cay) hiển thị thanh thông số trực quan. | Chuyển khung HUD đa cột sang giao diện *Pocket Cyber-Deck* một cột trên Mobile với cụm tab chuyển trang neo cố định cạnh dưới có vùng bấm rõ ràng, độ tương phản chữ đạt chuẩn WCAG. |
| **09** | **`organic`**<br>`/templates/organic/*` | **LÁ & MẦM — BOTANICAL TABLE**<br>Farm-to-Table & Macro Nutrition | **Split-Screen Sticky Botanical Index:** Cột trái ghim cố định bộ chỉ mục nông trại, bộ lọc chế độ ăn (`Vegan`, `Keto`, `Gluten-Free`) & thước đo dinh dưỡng + Cột phải trình bày thẻ bo góc hữu cơ mềm mại. | Nền Kem Yến Mạch `#F6F8F3`, Xanh Lá Rừng `#1E5631`, Đất Sét Ấm `#D97742`, Bề mặt Lá Non `#E8F0E3`, Chữ `#16261C`.<br>Font: `Fraunces` + `Nunito Sans` + `JetBrains Mono`. | Máy tính dinh dưỡng bàn ăn theo thời gian thực (**Tổng Kcal & Protein trong giỏ hàng**) dùng `CountUp` + Thẻ truy xuất nguồn gốc nông trại Đà Lạt / Đồng Nai trên từng món. | Tablet/Mobile thu cột lọc dinh dưỡng bên trái thành thanh chip cuộn ngang dính trên đầu thực đơn kèm huy hiệu tổng `Kcal` nổi gọn góc dưới. |
| **10** | **`cafe`**<br>`/templates/cafe/*` | **ATELIER ROASTERY & PÂTISSERIE**<br>Specialty Coffee & Artisan Bakery | **Boutique Awning & Pastry Vitrine:** Mái hiên tiệm bánh thanh lịch + Tủ kính trưng bày bánh nướng mới ra lò theo khung giờ sáng/chiều + Bảng cấu hình hạt cà phê rang xay & hộp bánh quà tặng. | Nền Kem Sữa Yến Mạch `#FAF5EE`, Nâu Espresso `#3C2415`, Caramel Ấm `#C67D3B`, Hồng Phấn Bơ `#F3DCE0`.<br>Font: `Playfair Display` + `Quicksand` + `Bodoni Moda`. | Bộ tùy chỉnh ly Specialty Coffee (Hạt Arabica Cầu Đất / Ethiopia, mức rang, loại sữa hạt, đá/nóng) & **Khay Xếp Hộp Bánh Pâtisserie 6 Ngăn** đẩy trọn hộp vào giỏ hàng. | Mobile hiển thị thực đơn dạng 2 cột thẻ bánh gọn xinh như ứng dụng đặt cà phê mang đi (Grab-and-Go), ưu tiên chọn nhanh size/đường/đá trong 1 chạm. |
| **11** | **`steakhouse`**<br>`/templates/steakhouse/*` | **IRON & EMBER**<br>Open-Fire Pitmaster Steakhouse | **Industrial Butcher & Smokehouse Tower:** Thanh điều hướng dọc thép tán đinh bên trái kèm đồng hồ nhiệt lò gỗ sồi + Bảng pha lóc thịt bò Dry-Aged đóng khung vát góc công nghiệp bên phải. | Nền Than Đá `#0C0A09`, Bề mặt Gang `#191615`, Cam Lửa Hồng `#FF4D00`, Hổ Phách Whisky `#F59E0B`, Chữ `#F5F5F4`.<br>Font: `Oswald` + `Karla` + `IBM Plex Mono`. | **Thước chọn 5 cấp độ chín trực quan** (*Blue Rare → Medium Rare 54°C → Well Done*) thay đổi lát cắt minh họa, kèm chọn sốt tiêu đen/nấm rừng & ghép Single Malt Whisky lưu thẳng vào dòng món. | Dưới `1024px`, tháp điều khiển bên trái tự gập thành thanh thép ngang trên đỉnh + bảng chọn độ chín dạng nút bấm ngang lớn dễ chạm. |
| **12** | **`korean-bbq`**<br>`/templates/korean-bbq/*` *(Mới)* | **HWARO SEOUL (화로)**<br>Charcoal Korean BBQ & Banchan | **Tabletop Grill & Banchan Orbit Layout:** Thanh header hiện đại kiểu Seoul Hannam-dong + Sơ đồ *Bàn Nướng Than Hoa Hút Khói* ở tâm điểm xung quanh là khay 8 món Panchan thay đổi miễn phí + Lưới Set Thịt Nướng & Soju. | Nền Đen Đá Bazan `#121113`, Đỏ Tương Ớt Gochujang `#D72638`, Vàng Đồng Vỉ Nướng `#E09F3E`, Xám Khói `#242226`, Chữ `#FAF7F2`.<br>Font: `Plus Jakarta Sans` + `Prompt` + `IBM Plex Mono`. | `SpotlightCard` ấm màu than hồng trên các khay thịt bò Hanwoo/Iberico + **Bộ ghép Set Nướng Theo Số Người** (2/4/6 người kèm chọn loại sốt chấm Ssamjang & Panchan yêu thích) và đặt bàn có vỉ nướng tại chỗ. | Mobile chuyển sơ đồ bàn nướng thành thẻ chọn nhanh *Set Nướng Nhóm* + thanh chuyển nhanh giữa *Thịt Nướng / Lẩu Kimchi / Đồ Uống Soju*. |
| **13** | **`glassmorphism`**<br>`/templates/glassmorphism/*` *(Mới)* | **AETHER PRISM LOUNGE**<br>Spatial Frosted-Glass Gastronomy | **Floating Translucent Island Architecture:** Các tấm kính mờ `backdrop-filter: blur(20px)` viền sáng mảnh `1px rgba(255,255,255,0.22)` trôi nổi trên nền dải màu quang phổ tĩnh lặng; thanh điều hướng đảo nổi (Floating Dock Header) tách khỏi mép màn hình. | Nền Chàm Không Gian `#0B1021` pha Quầng Aurora Tím-Lam mềm, Kính Mờ `rgba(255,255,255,0.09)`, Viền Pha Lê `#A5F3FC`, Điểm nhấn `#C084FC`.<br>Font: `Plus Jakarta Sans` + `Inter` + `Cinzel`. | `GlareHover` khúc xạ ánh sáng qua mặt kính mờ + `Magnet` nhẹ trên các nút CTA chính + chuyển cảnh lớp kính có chiều sâu không gian (tự tắt blur nặng/chuyển nền đặc hơn trên thiết bị cấu hình thấp hoặc `reduced-motion`). | Tự động giảm bán kính blur để mượt 60fps trên Mobile, thanh đảo nổi co lại thành viên thuốc kính trong suốt trên đỉnh kèm ngăn giỏ kính trượt mượt từ cạnh phải. |
| **14** | **`rooftop`**<br>`/templates/rooftop/*` | **CIELO 58 SKYLOUNGE**<br>Skyline Mixology, Tapas & Vinyl | **Asymmetric Horizon & Lounge Pod Shell:** Thanh điều hướng chân trời tầng 58 kèm bộ chọn *Khung Giờ Khí Quyển (Hoàng Hôn / Đêm Thành Phố)* + Bố cục thẻ Tapas & Cocktail đặt lệch tầng nghệ thuật + Sơ đồ đặt ghế *Sky-Pod* ngắm toàn cảnh. | Nền Bầu Trời Đêm `#050611`, Bề mặt `#0F1226`, Ngọc Lam Ánh Đèn `#00F5D4`, Hồng Hoàng Hôn `#F72585`, Vàng Amber `#FBBF24`.<br>Font: `Syne` + `Josefin Sans` + `JetBrains Mono`. | Chuyển đổi sắc thái ánh sáng trang theo khung giờ thưởng thức (*Sunset 17:30 vs. Midnight 22:00*), bộ lọc Cocktail theo nồng độ `ABV %` / hương vị & thẻ xác nhận đặt chỗ *58F VIP Boarding Pass*. | Trên Mobile sắp xếp sơ đồ *Sky-Pod* thành danh sách thẻ vuốt ngang có nhãn tầm nhìn (View Sông / View Bitexco / Quầy Bar DJ) & giỏ Tapas mở nhanh một chạm. |

---

## 7. Thiết Kế Restaurant Template Gallery (`src/gallery/`)

1. **`GalleryPage.tsx` (`/`):**
   - Hiển thị đầy đủ **14 mẫu website nhà hàng** với ảnh đại diện, thương hiệu, nhóm ẩm thực, bảng 5 chấm màu Design System, cặp Font đặc trưng và đặc điểm Layout/Tương tác.
   - Bộ lọc tức thì theo: **Nhóm phong cách** (*Á Đông Di Sản · Âu Mỹ & Fine Dining · Nướng, Đường Phố & Đương Đại · Cafe, Organic & Lounge*), **Chế độ màu** (*Sáng / Tối*) và **Tìm kiếm đa ngôn ngữ (`DE / EN / VI`)**.
   - Mỗi thẻ mẫu có 2 nút hành động rõ ràng:
     - **Xem Trước Đa Màn Hình (`TemplatePreview`)** → `/preview/:templateId`
     - **Mở Website Hoàn Chỉnh** → `/templates/:templateId`
   - Hiển thị trạng thái **Tài khoản thành viên dùng chung (`useAuth`)** và liên kết truy cập hệ thống cũ (bảo toàn Quy tắc 3).
2. **`TemplatePreview.tsx` (`/preview/:templateId`):**
   - Thanh công cụ phía trên cho phép chuyển đổi khung nhìn trực tiếp: **Desktop (`100%`) · Tablet (`768px`) · Mobile (`390px`)**, chuyển nhanh sang mẫu liền kề (`Trước / Tiếp` trong 14 mẫu), xem tóm tắt Design System (Palette, Fonts, Routes hỗ trợ) và nút **"Trải Nghiệm Toàn Màn Hình"** mở thẳng vào `/templates/:templateId`.

---

## 8. Đề Xuất Lộ Trình Triển Khai Theo Từng Giai Đoạn Kiểm Soát

Để tuân thủ nghiêm ngặt **Quy tắc 1, 2, 7 & 10** (*Chỉ làm 1 giai đoạn tại một thời điểm, kiểm thử kỹ trước khi qua giai đoạn mới*), lộ trình code sau khi kiến trúc này được phê duyệt được chia thành các giai đoạn độc lập, rõ ràng:

| Giai đoạn tiếp theo | Nội dung thực thi | Mục tiêu kiểm thử bắt buộc trước khi đóng giai đoạn |
| :--- | :--- | :--- |
| **Giai đoạn 5** | **Xây dựng Tầng Nền Tảng Dùng Chung (`src/shared/` & `src/app/`)** (`models`, `api`, `auth`, `services`, `hooks`, `utils`) + khắc phục toàn bộ lỗi logic Nhóm 2 ở tầng dịch vụ, bảo toàn 100% dữ liệu & 27 route cũ. | `tsc -b && vite build` đạt `0` lỗi; toàn bộ 27 route cũ vẫn hoạt động bình thường; kiểm thử các ràng buộc ngày đặt bàn, sức chứa, miễn phí hộp khi ăn tại bàn, lọc voucher và cô lập đơn theo `user.email`. |
| **Giai đoạn 6** | **Xây dựng `Restaurant Template Gallery` (`GalleryPage` & `TemplatePreview`) + Khung Router 14 Templates (`src/app/router/`)**. | Lọc 14 mẫu, chuyển khung nhìn Desktop/Tablet/Mobile trong `TemplatePreview`, đổi 3 ngôn ngữ `DE/EN/VI`, kiểm tra không gãy bất kỳ route cũ nào. |
| **Giai đoạn 7** | **Triển khai Nhóm Website 01 – 04 (`luxury`, `japanese`, `italian`, `street-food`)** với đủ các trang chức năng, Layout riêng, Design System riêng & Shared Services. | Kiểm thử biên dịch + luồng Đặt món, Khuyến mãi, Đặt bàn, Đánh giá, Liên hệ, Đăng nhập SSO trên cả 4 website. |
| **Giai đoạn 8** | **Triển khai Nhóm Website 05 – 09 (`burger`, `seafood`, `vietnamese`, `cyberpunk`, `organic`)** (bao gồm 2 phong cách mới hoàn toàn `burger` & `cyberpunk`). | Kiểm thử biên dịch + tương tác đặc trưng (xếp lớp Burger, tính tiền Hải sản theo Kg, tùy chỉnh Ramen 2099, tính Kcal bàn ăn) & responsive riêng trên cả 5 website. |
| **Giai đoạn 9** | **Triển khai Nhóm Website 10 – 14 (`cafe`, `steakhouse`, `korean-bbq`, `glassmorphism`, `rooftop`)** (bao gồm `korean-bbq` & `glassmorphism` mới hoàn toàn). | Kiểm thử biên dịch + tương tác đặc trưng (hộp bánh/cà phê, độ chín Steak, bàn nướng Hàn Quốc, kính mờ tối ưu FPS, đặt chỗ tầng 58) trên cả 5 website. |
| **Giai đoạn 10** | **Kiểm thử Tích hợp Toàn Nền Tảng, Đa ngôn ngữ (`DE/EN/VI`), Trợ năng (`prefers-reduced-motion`) & Nghiệm thu 14 Website.** | Kiểm thử xuyên suốt SSO đăng nhập 1 lần qua 14 mẫu, tách biệt giỏ hàng từng nhà hàng, không lỗi console/build/responsive. |

---

## 9. Các Điểm Cần Người Dùng Xác Nhận Trước Khi Triển Khai Code

1. **Vị trí thư mục gốc Frontend:** Bạn xác nhận chọn **Phương án A (Khuyến nghị — đặt `app/`, `gallery/`, `templates/`, `shared/` trực tiếp bên trong `src/` hiện tại để không phá vỡ cấu hình gốc Vite & giữ 100% route cũ)** hay muốn bọc toàn bộ dự án hiện tại vào thư mục con `frontend/src/`?
2. **Xác nhận danh sách 14 thương hiệu & kiến trúc Layout/Design System độc lập** tại **Mục 6** (`luxury`, `japanese`, `italian`, `street-food`, `burger`, `seafood`, `vietnamese`, `cyberpunk`, `organic`, `cafe`, `steakhouse`, `korean-bbq`, `glassmorphism`, `rooftop`).
3. **Xác nhận tầng `shared/api` + `shared/services`:** Chạy trên `LocalStorageAdapter` đa thuê bao thống nhất (tương thích ngược dữ liệu cũ, sẵn sàng cắm `VITE_API_BASE_URL` khi bạn cung cấp máy chủ Backend thật, tuyệt đối không tạo fake HTTP API).
