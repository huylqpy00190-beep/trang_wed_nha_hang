# BACKEND, API & DATABASE AUDIT — BÁO CÁO KIỂM TOÁN TẦNG DỮ LIỆU & DỊCH VỤ

> **Ngày kiểm toán:** 2026-12-08  
> **Đối tượng khảo sát:** Toàn bộ thư mục dự án `/Users/aigen/Downloads/trang_wed_nha_hang` (kế thừa từ `PROJECT_OVERVIEW.md` và `CURRENT_FEATURE_AUDIT.md`)  
> **Tuân thủ nguyên tắc:** Không thay đổi Schema dữ liệu · Không sửa mã nguồn · Không tạo API giả · Báo cáo 100% theo sự thật mã nguồn thực tế.

---

## TÓM TẮT KẾT LUẬN KIỂM TOÁN (EXECUTIVE SUMMARY)

Qua quét tĩnh toàn bộ cây thư mục, file cấu hình (`package.json`, `vite.config.ts`, `tsconfig.json`) và 89 file mã nguồn trong `src/`:

1. **Máy chủ Backend:** **KHÔNG TỒN TẠI** trong dự án hiện tại (`0` thư mục `backend/` hoặc `server/`, `0` cấu hình `server.proxy` trong `vite.config.ts`, `0` file `.env`).
2. **Giao thức API mạng:** **`0` HTTP/REST/GraphQL/WebSocket Endpoint** (`0` lệnh `fetch`, `axios`, `XMLHttpRequest`, `WebSocket`). Mạng trình duyệt chỉ tải tài nguyên tĩnh bên ngoài gồm Google Fonts (`index.html`) và ảnh tĩnh Unsplash (`https://images.unsplash.com/...`).
3. **Hệ quản trị Cơ sở dữ liệu (DBMS):** **`0` Database Server** (không có PostgreSQL, MySQL, SQLite, MongoDB, Prisma, Supabase hay Firebase).
4. **Kiến trúc thay thế thực tế đang vận hành:** Toàn bộ dữ liệu và logic nghiệp vụ đang được vận hành bằng **Tầng Dịch Vụ Nội Bộ Phía Client (In-Process Client Services — Context & Custom Hooks)** kết hợp **Kho Dữ Liệu Tĩnh TypeScript (In-Memory Read-Only Catalogs)** và **Cơ Sở Dữ Liệu Trình Duyệt (`Web Storage API`: `localStorage` & `sessionStorage`)**.

Báo cáo dưới đây trình bày trung thực trạng thái **`0 Backend / 0 HTTP API / 0 DBMS`** ở từng mục trong 10 hạng mục yêu cầu, đồng thời **kiểm kê chi tiết toàn bộ giao diện hàm dịch vụ (Client Service Signatures), cấu trúc dữ liệu (Virtual Storage Schema) và quan hệ thực thể hiện có** để xác định chính xác phần dùng chung cho **14 mẫu website nhà hàng** mà không tạo API giả (Quy tắc 4 & Quy tắc 9).

---

## 1. Các API Endpoint Hiện Có

- **Số lượng HTTP / REST / GraphQL API Endpoint thực tế:** **`0` endpoint.**
- **Bằng chứng trực tiếp trong source code:**
  - `src/trattoria/pages/CheckoutPage.tsx` (dòng 133–136): Khi chọn cổng thanh toán trực tuyến, hệ thống chủ động trả về mã lỗi nội bộ `ERR_NO_PAYMENT_BACKEND` (*"Cổng thanh toán thẻ / Ví điện tử trực tuyến chưa được kết nối máy chủ Backend"*).
  - `src/trattoria/pages/AccountPage.tsx` (dòng 168–170): Ghi chú rõ *"Chế độ minh bạch chưa có Backend: Tài khoản và lịch sử đơn nháp / đặt bàn được lưu cục bộ an toàn trên trình duyệt"*.
  - `src/trattoria/pages/BookingPage.tsx` (dòng 174): Ghi chú *"hệ thống đang chạy ở chế độ Frontend chưa nối Backend"*.

### Bảng Đối Chiếu 17 Giao Diện Hàm Dịch Vụ Nội Bộ Hiện Đang Đóng Vai Trò Tầng Truy Xuất Dữ Liệu
*(Lưu ý: Đây là các hàm TypeScript đồng bộ trong bộ nhớ Client, **không phải HTTP API**)*

| Mã số | Nhóm nghiệp vụ | Tên phương thức thực tế trong Code | Vị trí khai báo | Phạm vi hiện tại |
| :---: | :--- | :--- | :--- | :--- |
| S-01 | Xác thực | `loginLocal(email, password)` | `TrattoriaStore.tsx:326` | Chỉ hệ 10 trang Trattoria |
| S-02 | Xác thực | `registerLocal(fullName, email, phone, password)` | `TrattoriaStore.tsx:351` | Chỉ hệ 10 trang Trattoria |
| S-03 | Hồ sơ | `updateProfile(patch)` | `TrattoriaStore.tsx:392` | Chỉ hệ 10 trang Trattoria |
| S-04 | Xác thực | `logoutLocal()` | `TrattoriaStore.tsx:419` | Chỉ hệ 10 trang Trattoria |
| S-05 | Giỏ hàng (Hệ A) | `addToCart(item)` / `updateQty(lineKey, delta)` / `removeLine(lineKey)` / `clearCart()` | `TrattoriaStore.tsx:179-212` | Chỉ hệ 10 trang Trattoria |
| S-06 | Giỏ hàng (Hệ B) | `useCartEngine(conceptId)` → `addItem`, `updateQuantity`, `removeItem`, `clearCart` | `useCartEngine.ts:26-51` | 13 Concept độc lập |
| S-07 | Khuyến mãi | `applyVoucherCode(rawCode)` / `removeVoucher()` | `TrattoriaStore.tsx:264-297` | Chỉ hệ 10 trang Trattoria |
| S-08 | Đặt hàng (Hệ A) | `createDraftOrder(payload)` | `TrattoriaStore.tsx:299` | Chỉ hệ 10 trang Trattoria |
| S-09 | Đặt hàng (Hệ B) | `useCartEngine(conceptId).submitOrder(customerPhone, note)` | `useCartEngine.ts:53` | 8/13 Concept độc lập |
| S-10 | Đặt bàn (Hệ A) | `createBooking(payload)` | `TrattoriaStore.tsx:312` | Chỉ hệ 10 trang Trattoria |
| S-11 | Đặt bàn (Hệ B) | `useReservationEngine(conceptId, defaultZone).submitReservation(e)` | `useReservationEngine.ts:54` | 13 Concept độc lập |
| S-12 | Thực đơn & Lọc | `useMenuFilter(dishes, initialCategory)` | `useMenuFilter.ts:15` | 13 Concept độc lập |
| S-13 | Thực đơn Ý | Truy xuất trực tiếp hằng số `TRATTORIA_DISHES`, `TRATTORIA_CATEGORIES` | `trattoriaData.ts:18-511` | Chỉ hệ 10 trang Trattoria |
| S-14 | Danh mục mẫu | Truy xuất trực tiếp hằng số `CONCEPTS_META`, `IMG` | `conceptsCatalog.ts:6-504` | Gallery, Navigator & 13 Concepts |
| S-15 | Tiền tệ & Theme | `toEurValue(amount)` / `formatEur(amount)` / `formatVnd(amount)` / `useDocumentTheme` | `useDocumentTheme.ts:12-42` | Toàn bộ 24 trang |
| S-16 | Đa ngôn ngữ | `useI18n()` → `lang`, `setLang(next)`, `t(viText)`, `getTrilingualSearchBlob` | `I18nContext.tsx:33-302` | Toàn bộ 24 trang |
| S-17 | Trợ năng | `useReducedMotion()` | `useReducedMotion.ts:3` | Toàn bộ hiệu ứng chuyển động |

---

## 2. HTTP Method

- **Giao tiếp dữ liệu nghiệp vụ với Backend:** **`N/A` (Không có HTTP Request nào được gửi đi).**
- **Tài nguyên tĩnh bên thứ ba duy nhất trình duyệt tải qua HTTP `GET`:**
  1. `GET https://fonts.googleapis.com/css2?family=...` (tải stylesheet 35 họ chữ trong `index.html`).
  2. `GET https://images.unsplash.com/photo-{id}?auto=format&fit=crop&w={w}&q=80` (tải ảnh món ăn & không gian nhà hàng từ CDN Unsplash).

---

## 3. Request Parameters (Tham Số Đầu Vào Của Các Hàm Nghiệp Vụ Hiện Có)

Vì chưa có HTTP Request, dưới đây là đặc tả chính xác kiểu tham số đầu vào (`Input Payload`) đang được sử dụng trong mã nguồn TypeScript hiện tại:

| Phương thức nội bộ | Tham số đầu vào (TypeScript Signature thực tế) | Quy tắc kiểm tra hợp lệ (Validation) hiện có |
| :--- | :--- | :--- |
| `loginLocal` | `email: string`, `password: string` | `email` chứa `'@'`; `password.length >= 6`; tồn tại trong `cf_trattoria_accounts_v4`. |
| `registerLocal` | `fullName: string`, `email: string`, `phone: string`, `password: string` | `fullName.trim().length >= 2`; Regex Email; Regex SĐT `/^(0\|\+84\|\+49\|\+[1-9][0-9]{0,2})[0-9]{7,12}$/`; `password.length >= 6`; không trùng `email`. |
| `updateProfile` | `patch: Partial<LocalUserProfile>` (`fullName?`, `phone?`, `defaultAddress?`, `favoriteWine?`) | Yêu cầu đang có phiên `user`; `fullName >= 2` ký tự; SĐT khớp Regex quốc tế. |
| `addToCart` *(Trattoria)* | `Omit<TrattoriaCartItem, 'lineKey'>` (`dishId`, `slug`, `name`, `image`, `basePrice`, `optionsExtra`, `selectedOptionsLabel`, `kitchenNote`, `quantity`) | Gộp dòng nếu trùng khóa `${dishId}__${selectedOptionsLabel}__${kitchenNote.trim()}`. |
| `addItem` *(useCartEngine)* | `Omit<CartEntry, 'key' \| 'quantity'> & { quantity?: number }` (`dishId`, `name`, `unitPrice`, `image`, `weightKg?`, `optionSummary?`, `extraFee?`, `quantity?`) | Gộp dòng nếu trùng khóa `${dishId}__${optionSummary \|\| 'std'}__${weightKg \|\| 1}`. |
| `applyVoucherCode` | `rawCode: string` | Không rỗng; hỗ trợ alias (`NONNA50K` → `NONNA2EUR`, `FAMIGLIA120` → `FAMIGLIA5`); `status === 'active'`; `subtotal >= minOrderAmount`. |
| `createDraftOrder` *(Trattoria)* | `Omit<DraftOrderRecord, 'draftId' \| 'createdAt'>` (`customerName`, `phone`, `email`, `fulfillmentType: 'delivery' \| 'pickup' \| 'dine_in_table'`, `addressOrPickupInfo`, `paymentMethodLabel`, `items`, `subtotal`, `discountAmount`, `packagingOrDeliveryFee`, `totalAmount`, `voucherCode?`, `note?`) | Kiểm tra ở `CheckoutPage`: `customerName >= 2`, SĐT hợp lệ, Email hợp lệ (nếu nhập), `address >= 8` (nếu `delivery`), chặn nếu `paymentMethod` bắt đầu bằng `'ONLINE_GATEWAY'`. |
| `submitOrder` *(useCartEngine)* | `customerPhone: string`, `note: string = ''` | Giỏ không rỗng (`items.length > 0`); `customerPhone` khớp Regex SĐT quốc tế. |
| `createBooking` *(Trattoria)* | `Omit<TrattoriaBookingRecord, 'bookingRef' \| 'createdAt'>` (`guestName`, `phone`, `email`, `date`, `timeSlot`, `guests`, `seatingArea`, `occasion`, `specialRequest`) | Kiểm tra ở `BookingPage`: `guestName >= 2`, SĐT hợp lệ, `date >= today` (giờ địa phương), `timeSlot` không có cờ `full: true`. |
| `submitReservation` *(useReservationEngine)* | `e?: React.FormEvent` (đọc từ state `form: ReservationInput` gồm `guestName`, `phone`, `date`, `timeSlot`, `guests`, `seatingZone`, `notes`) | `guestName >= 2`, SĐT hợp lệ, `date` không rỗng *(hiện thiếu kiểm tra `date >= today`)*. |
| `useMenuFilter` | `dishes: DishItem[]`, `initialCategory: string = 'all'` + state (`activeCategory`, `searchQuery`, `activeTag`) | Chuẩn hóa Unicode NFD bỏ dấu tiếng Việt & chuyển `ß → ss` để khớp chuỗi 3 ngôn ngữ. |

---

## 4. Response Structure (Cấu Trúc Dữ Liệu Trả Về Thực Tế)

Không có HTTP JSON Envelope (`{ status, data, meta }`). Các hàm dịch vụ trả về trực tiếp Object/Primitive TypeScript như sau:

### 4.1. Nhóm Xác Thực & Hồ Sơ (`loginLocal`, `registerLocal`, `updateProfile`)
```ts
// Giá trị trả về trực tiếp:
type AuthActionResult = {
  ok: boolean;
  error?: string; // Chuỗi thông báo tiếng Việt (được I18nProvider dịch tự động sang DE/EN trên DOM)
};

// State `user` được cập nhật trong TrattoriaContext:
interface LocalUserProfile {
  fullName: string;
  email: string;
  phone: string;
  defaultAddress: string;
  favoriteWine: string;
  memberTier: string; // Mặc định: "Famiglia Member"
  joinedAt: string;   // Định dạng toLocaleDateString('vi-VN')
}
```

### 4.2. Nhóm Đặt Hàng (`createDraftOrder` vs `submitOrder`)
```ts
// 1. TrattoriaStore.createDraftOrder() trả về bản ghi đầy đủ và lưu vào localStorage:
interface DraftOrderRecord {
  draftId: string; // Mẫu: "CF-DRAFT-10000..99999"
  createdAt: string; // toLocaleString('vi-VN')
  customerName: string;
  phone: string;
  email: string;
  fulfillmentType: 'delivery' | 'pickup' | 'dine_in_table';
  addressOrPickupInfo: string;
  paymentMethodLabel: string;
  items: TrattoriaCartItem[];
  subtotal: number;
  discountAmount: number;
  packagingOrDeliveryFee: number;
  totalAmount: number;
  voucherCode?: string;
  note?: string;
}

// 2. useCartEngine.submitOrder() chỉ trả về chuỗi mã đơn tạm thời trên RAM:
type QuickOrderResult = string | null; // Mẫu: "ORD-STR-4821" hoặc null nếu lỗi
```

### 4.3. Nhóm Đặt Bàn (`createBooking` vs `submitReservation`)
```ts
// 1. TrattoriaStore.createBooking():
interface TrattoriaBookingRecord {
  bookingRef: string; // Mẫu: "CF-TABLE-10000..99999"
  createdAt: string;
  guestName: string;
  phone: string;
  email: string;
  date: string;       // YYYY-MM-DD
  timeSlot: string;   // HH:mm
  guests: number;
  seatingArea: string;
  occasion: string;
  specialRequest: string;
}

// 2. useReservationEngine.submitReservation():
interface ReservationRecord {
  bookingCode: string; // Mẫu: "RSV-LUX-10000..99999"
  conceptId: string;
  guestName: string;
  phone: string;
  date: string;
  timeSlot: string;
  guests: number;
  seatingZone: string;
  notes: string;
  createdAt: string;   // HH:mm
}
```

---

## 5. Authentication (Cơ Chế Xác Thực Hiện Tại)

- **Backend / Token Authentication:** **Không có** (Không sử dụng JWT, Session ID, Cookie `HttpOnly`, OAuth2, Firebase Auth hay Basic Auth).
- **Cơ chế mô phỏng cục bộ đang chạy (`src/trattoria/context/TrattoriaStore.tsx`):**
  1. **Lưu trữ danh tính:** Toàn bộ tài khoản đăng ký trên trình duyệt được lưu dưới dạng mảng JSON tại `localStorage['cf_trattoria_accounts_v4']` theo kiểu `StoredAccount` (`LocalUserProfile & { passwordHashSim: string }`).
  2. **Xử lý mật khẩu:** Sử dụng hàm `encodePasswordSafe(raw) = btoa(encodeURIComponent(raw))` (dòng 101–103). Đây là phép mã hóa Base64 phục vụ mô phỏng phía Client, **không phải hàm băm mật mã học** (`bcrypt`/`argon2`).
  3. **Duy trì phiên đăng nhập:** Khi đăng nhập/đăng ký thành công, đối tượng `LocalUserProfile` (đã lược bỏ `passwordHashSim`) được ghi vào `localStorage['cf_trattoria_user_v4']`. Phiên tồn tại vô thời hạn cho tới khi người dùng bấm *"Đăng Xuất Phiên Này"* (`logoutLocal()`) hoặc xóa dữ liệu trình duyệt.
  4. **Độ phủ:** Mới chỉ gắn vào trang `/account`, `/checkout` (tự điền thông tin) và `/booking` (tự điền thông tin) của hệ Trattoria; **13 mẫu Concept độc lập chưa sử dụng cơ chế xác thực này**.

---

## 6. Authorization (Cơ Chế Phân Quyền Hiện Tại)

- **Hệ thống phân quyền (RBAC / ABAC / Route Guard):** **Hoàn toàn không có (`0` lớp kiểm soát quyền truy cập).**
- **Chi tiết thực tế trong mã nguồn:**
  1. **Không có trường Vai trò (`role`):** `LocalUserProfile` không có phân biệt `customer`, `staff`, `manager`, hay `admin` (chỉ có nhãn hạng thành viên hiển thị `memberTier: 'Famiglia Member'`).
  2. **Không có Protected Routes:** Tất cả 27 `<Route>` trong `src/App.tsx` đều mở công khai. Khách vãng lai (chưa đăng nhập) có thể truy cập và thao tác trọn vẹn tại `/cart`, `/checkout`, `/booking`, `/promotions` và `/account`.
  3. **Không cô lập quyền sở hữu dữ liệu (Row-Level Ownership):** Các bản ghi trong `cf_trattoria_orders_v4` và `cf_trattoria_bookings_v4` không được lọc theo danh tính người dùng đang đăng nhập, và mã giảm giá nhóm `member` (`FAMIGLIA5`) không chặn người dùng chưa đăng nhập.

---

## 7. Các Bảng Database (Kiểm Kê Cấu Trúc Lưu Trữ Thực Tế Thay Thế Database)

- **Số bảng SQL / Collection NoSQL trên máy chủ:** **`0` bảng.**
- **Lược đồ Dữ liệu Thực Tế Phía Client (Client Persistence & Static Catalog Schema):**  
  Để bảo toàn tuyệt đối dữ liệu đang hoạt động theo **Quy tắc 5 (*Không tự ý thay đổi Database Schema*)**, dưới đây là toàn bộ **10 Kho Lưu Trữ Web Storage** và **6 Thực Thể Dữ Liệu Tĩnh** đang đóng vai trò "Bảng dữ liệu" của ứng dụng:

### 7.1. Các Kho Dữ Liệu Ghi/Đọc Trên Trình Duyệt (Mutable Web Storage Collections)

| STT | Tên Khóa (`Storage Key`) | Loại Storage | Kiểu Dữ Liệu (`Schema Type`) | Khóa Chính Logic (`PK`) | Các Trường Dữ Liệu Chính |
| :---: | :--- | :---: | :--- | :--- | :--- |
| 1 | `cf_trattoria_accounts_v4` | `localStorage` | `StoredAccount[]` | `email` | `email`, `fullName`, `phone`, `defaultAddress`, `favoriteWine`, `memberTier`, `joinedAt`, `passwordHashSim` |
| 2 | `cf_trattoria_user_v4` | `localStorage` | `LocalUserProfile \| null` | `email` | `email`, `fullName`, `phone`, `defaultAddress`, `favoriteWine`, `memberTier`, `joinedAt` |
| 3 | `cf_trattoria_cart_v4` | `localStorage` | `TrattoriaCartItem[]` | `lineKey` | `lineKey`, `dishId`, `slug`, `name`, `image`, `basePrice`, `optionsExtra`, `selectedOptionsLabel`, `kitchenNote`, `quantity` |
| 4 | `cf_trattoria_voucher_v4` | `localStorage` | `string` | *(scalar)* | Chuỗi mã voucher đang kích hoạt (VD: `"NONNA2EUR"`) |
| 5 | `cf_trattoria_orders_v4` | `localStorage` | `DraftOrderRecord[]` | `draftId` | `draftId`, `createdAt`, `customerName`, `phone`, `email`, `fulfillmentType`, `addressOrPickupInfo`, `paymentMethodLabel`, `items[]`, `subtotal`, `discountAmount`, `packagingOrDeliveryFee`, `totalAmount`, `voucherCode?`, `note?` |
| 6 | `cf_trattoria_bookings_v4` | `localStorage` | `TrattoriaBookingRecord[]` | `bookingRef` | `bookingRef`, `createdAt`, `guestName`, `phone`, `email`, `date`, `timeSlot`, `guests`, `seatingArea`, `occasion`, `specialRequest` |
| 7 | `restaurant_cart_${conceptId}` | `localStorage` | `CartEntry[]` *(×13 khóa)* | `key` | `key`, `dishId`, `name`, `unitPrice`, `quantity`, `weightKg?`, `optionSummary?`, `extraFee?`, `image` |
| 8 | `restaurant_resv_${conceptId}` | `localStorage` | `ReservationRecord[]` *(×13 khóa)* | `bookingCode` | `bookingCode`, `conceptId`, `guestName`, `phone`, `date`, `timeSlot`, `guests`, `seatingZone`, `notes`, `createdAt` |
| 9 | `agy_restaurant_lang_v1` | `localStorage` | `AppLanguage` | *(scalar)* | `'de' \| 'en' \| 'vi'` |
| 10 | `demo_nav_bar_pos_v2` | `sessionStorage` | `DragCoords` | *(scalar)* | `x: number`, `y: number` |

### 7.2. Các Bộ Dữ Liệu Danh Mục Tĩnh Chỉ Đọc (Read-Only Static Catalogs)

| STT | Tên Thực Thể / Hằng Số | File Lưu Trữ | Khóa Chính (`PK`) | Số Bản Ghi Hiện Có | Vai Trò |
| :---: | :--- | :--- | :--- | :---: | :--- |
| 1 | `CONCEPTS_META` (`ConceptMeta[]`) | `src/data/conceptsCatalog.ts` | `id` / `slug` | 13 | Metadata thương hiệu, route, nhóm ẩm thực, bảng màu, font chữ, ảnh đại diện của 13 mẫu. |
| 2 | `TRATTORIA_CATEGORIES` | `src/trattoria/data/trattoriaData.ts` | `id` | 7 (`all` + 6 nhóm) | Danh mục phân loại thực đơn nhà hàng Ý. |
| 3 | `TRATTORIA_DISHES` (`TrattoriaDish[]`) | `src/trattoria/data/trattoriaData.ts` | `id` & `slug` | 16 | Thực đơn chi tiết đầy đủ nguyên liệu, chất gây dị ứng, tồn kho, ghép vang & nhóm tùy chọn (`DishOptionGroup[]`). |
| 4 | `*_DISHES` (`DishItem[]`) | 13 file `*Page.tsx` trong `src/concepts/` | `id` | ~6–8 món / concept | Thực đơn riêng gắn kèm thuộc tính đặc thù của từng concept (`kcal`, `spiceLevel`, `sizeSpec`, `cookingStyles`, `regionTag`, `donenessNote`, `salsaHeat`, `brothPair`, `abvNote`...). |
| 5 | `TRATTORIA_VOUCHERS` (`VoucherItem[]`) | `src/trattoria/data/trattoriaData.ts` | `code` | 4 | Danh mục mã khuyến mãi, điều kiện đơn tối thiểu, loại giảm giá (`percent` / `fixed`) và trạng thái. |
| 6 | `ReviewItem` *(Chỉ mới có Schema)* | `src/types/concept.ts` | `id` | 0 *(chưa sử dụng)* | Kiểu dữ liệu đánh giá khách hàng đã định nghĩa sẵn nhưng chưa có bảng dữ liệu chung. |

---

## 8. Quan Hệ Giữa Các Bảng / Thực Thể Dữ Liệu

Sơ đồ dưới đây mô tả chính xác các mối quan hệ tham chiếu thực tế trong code (bao gồm cả sự tách biệt giữa Hệ A `Trattoria` và Hệ B `13 Concepts`, cùng các liên kết khóa ngoại đang bị khuyết):

```mermaid
erDiagram
    CONCEPT_META ||--o{ CONCEPT_DISH_ITEM : "defines menu per concept (inline)"
    CONCEPT_META ||--o{ CONCEPT_CART_STORAGE : "partitions by conceptId"
    CONCEPT_META ||--o{ CONCEPT_RESV_STORAGE : "partitions by conceptId"
    CONCEPT_DISH_ITEM ||--o{ CONCEPT_CART_STORAGE : "dishId snapshot"

    TRATTORIA_CATEGORY ||--o{ TRATTORIA_DISH : "category"
    TRATTORIA_DISH ||--o{ DISH_OPTION_GROUP : "embeds optionGroups[]"
    DISH_OPTION_GROUP ||--o{ DISH_OPTION_CHOICE : "embeds choices[]"
    TRATTORIA_DISH ||--o{ TRATTORIA_CART_ITEM : "dishId + slug snapshot"
    TRATTORIA_VOUCHERS ||--o{ TRATTORIA_ACTIVE_VOUCHER : "code"
    TRATTORIA_CART_ITEM }|--|| DRAFT_ORDER_RECORD : "copied into items[]"
    TRATTORIA_VOUCHERS ||--o{ DRAFT_ORDER_RECORD : "voucherCode (optional)"
    STORED_ACCOUNT ||--o| LOCAL_USER_PROFILE : "active session by email"
```

### Phân Tích Chi Tiết Các Mối Quan Hệ & Điểm Đứt Gãy Khóa Ngoại
1. **Quan hệ phân vùng đa nhà hàng (`ConceptMeta.id` → `useCartEngine` / `useReservationEngine`):**
   - Mỗi `conceptId` (`'luxury'`, `'minimalist'`, `'street'`, `'japanese'`, `'seafood'`...) tạo ra một không gian khóa độc lập `restaurant_cart_${conceptId}` và `restaurant_resv_${conceptId}`, giúp giỏ hàng và lịch đặt bàn của nhà hàng này không bị trộn lẫn sang nhà hàng khác.
   - *Lưu ý:* Tại `11-cantonese-dimsum/CantoneseDimsumPage.tsx`, `conceptId` truyền vào hook là `'mexican'` (khớp với `CONCEPTS_META` có `id: 'mexican'`).
2. **Quan hệ Nhúng & Sao Chép Bản Chụp (Embedded & Snapshot Relationships):**
   - `TrattoriaDish` nhúng trực tiếp `optionGroups: DishOptionGroup[]` và `winePairing`.
   - Khi thêm vào giỏ hoặc tạo `DraftOrderRecord`, thông tin món (`name`, `basePrice`, `optionsExtra`, `selectedOptionsLabel`) được **sao chép snapshot** vào `TrattoriaCartItem` và `DraftOrderRecord.items` (đúng chuẩn nghiệp vụ hóa đơn để không bị sai lệch tổng tiền nếu giá gốc thay đổi).
3. **Hai quan hệ khóa ngoại đang bị khuyết trong code hiện tại:**
   - **`StoredAccount.email` ↔ `DraftOrderRecord.email` / `TrattoriaBookingRecord.email`:** Dù cả hai bảng đơn hàng và đặt bàn đều có trường `email`, không có ràng buộc khóa ngoại bắt buộc hay bộ lọc truy vấn theo `user.email`, khiến mọi tài khoản trên cùng máy dùng chung một danh sách lịch sử.
   - **`TrattoriaBookingRecord.bookingRef` ↔ `DraftOrderRecord` (`dine_in_table`):** Khi khách đặt món ăn tại bàn đã đặt và nhập mã `CF-TABLE-xxxxx`, mã này chỉ bị gộp thành chuỗi mô tả trong `addressOrPickupInfo`, chưa lưu thành trường khóa ngoại `bookingRef` riêng biệt và không kiểm tra mã bàn có tồn tại thật hay không.

---

## 9. Các Service Nghiệp Vụ Hiện Có

Dự án hiện chưa tách thư mục `services/` độc lập mà đặt logic nghiệp vụ trong **1 Context Store + 6 Custom Hooks / Providers**:

1. **`TrattoriaStore` (`src/trattoria/context/TrattoriaStore.tsx` — 460 dòng):**
   - Đóng vai trò Monolithic Store cho hệ 10 trang Casa Fiorentina, gộp 6 mảng nghiệp vụ: Quản lý Toast thông báo, Giỏ hàng đa tùy chọn, Kiểm tra & tính chiết khấu Voucher, Khởi tạo Đơn đặt món nháp (`DraftOrder`), Khởi tạo Phiếu đặt bàn (`Booking`), và Đăng ký/Đăng nhập/Cập nhật hồ sơ thành viên cục bộ (`Local Auth`).
2. **`useCartEngine` (`src/hooks/useCartEngine.ts` — 98 dòng):**
   - Service giỏ hàng đa mẫu (nhận tham số `conceptId`), hỗ trợ cả món tính theo phần lẫn món tính theo cân nặng (`weightKg` × `unitPrice` + `extraFee`), đồng bộ `localStorage` và chốt đơn nhanh bằng số điện thoại.
3. **`useReservationEngine` (`src/hooks/useReservationEngine.ts` — 94 dòng):**
   - Service quản lý form đặt bàn đa mẫu (nhận `conceptId` và `defaultZone`), kiểm tra họ tên/SĐT, sinh mã `RSV-...` và lưu mảng lịch sử đặt bàn theo từng mẫu vào `localStorage`.
4. **`useMenuFilter` (`src/hooks/useMenuFilter.ts` — 44 dòng):**
   - Service lọc danh sách `DishItem[]` theo danh mục, thẻ thuộc tính (`dietaryTags` / `cookingStyles`) và tìm kiếm văn bản bỏ dấu xuyên 3 ngôn ngữ.
5. **`useDocumentTheme` & Currency Utility (`src/hooks/useDocumentTheme.ts` — 49 dòng):**
   - Service quy đổi đơn vị tiền tệ gốc sang **Euro (`EUR €`)** theo chuẩn Đức (`de-DE`, tỷ giá `1 € = 25.000`), quản lý `document.title`, màu nền trang và cuộn mượt tới neo section (`scrollToSection`).
6. **`I18nProvider` & Trilingual Translation Service (`src/i18n/` — 2.828 dòng):**
   - Service dịch thuật thời gian thực `VI ↔ DE / EN` kết hợp từ điển tĩnh `TRANSLATIONS_DE_EN`, bộ mẫu biểu thức động `dynamicPatterns.ts` và cơ chế tạo chỉ mục tìm kiếm 3 ngôn ngữ `getTrilingualSearchBlob`.
7. **`useReducedMotion` (`src/trattoria/motion/useReducedMotion.ts` — 18 dòng):**
   - Service lắng nghe cài đặt giảm chuyển động của hệ điều hành để tối ưu hiệu năng Canvas/Animation.

---

## 10. Các Chức Năng Backend Đang Được Sử Dụng

- **Số lượng chức năng Backend máy chủ đang được sử dụng:** **`0` chức năng.**
- Toàn bộ 100% tính năng trên cả 24 màn hình hiện tại (Gallery + 10 trang Trattoria + 13 trang Concept) đều thực thi hoàn toàn trong trình duyệt (Client-Side Runtime) mà không phụ thuộc vào bất kỳ tiến trình Backend nào.

---

## 11. Xác Định Dịch Vụ Dữ Liệu / Hợp Đồng API Có Thể Dùng Chung Cho 14 Website

Tuân thủ đồng thời **Quy tắc 4** (*Không tạo API giả để thay thế API thật*), **Quy tắc 5** (*Không tự ý thay đổi Database Schema*), **Quy tắc 8** (*Không để các template phụ thuộc vào layout riêng của nhau*) và **Quy tắc 9** (*Tất cả template phải dùng chung các dịch vụ dữ liệu cần thiết*):

### 11.1. Nguyên Tắc Thiết Kế Tầng `shared/` Cho 14 Mẫu Nhà Hàng
- **Tuyệt đối không dựng Fake HTTP Server / Fake `fetch('/api/...')` giả mạo Backend:** Khi dự án chưa có Backend thật, thư mục `shared/services/` cung cấp các **Domain Data Services tường minh** làm việc trên kho dữ liệu tĩnh + `localStorage` (giữ tương thích hoàn toàn với các khóa `localStorage` hiện có), trong khi `shared/api/` chỉ định nghĩa **Interface / Adapter Contract thuần túy** để sẵn sàng cắm kết nối HTTP thật trong tương lai mà không phải sửa bất kỳ file nào trong `templates/*`.
- **Tách hoàn toàn Logic dữ liệu khỏi Giao diện (`TrattoriaLayout` / CSS từng mẫu):** Mọi service trong `shared/` chỉ trao đổi dữ liệu thuần (headless hooks & TypeScript services), không phụ thuộc vào bất kỳ layout hay theme cụ thể nào.

### 11.2. Bảng Phân Loại Khả Năng Tái Sử Dụng Cho 14 Mẫu Website (`templates/*`)

| STT | Nhóm Dịch Vụ Dữ Liệu (`shared/`) | Nguồn Kế Thừa Từ Dự Án Hiện Tại | Cơ Chế Phân Vùng Giữa 14 Mẫu | Mức Độ Dùng Chung Cho 14 Website |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Menu & Category Service** (`menuService` / `useMenuFilter`) | Hợp nhất thế mạnh của `useMenuFilter.ts` + bộ lọc nâng cao (giá, trạng thái, chay, sắp xếp) từ `MenuPage.tsx` trên model `DishItem` / `TrattoriaDish`. | Phân vùng dữ liệu món ăn & danh mục theo `templateId` (`luxury`, `japanese`, `italian`, `street-food`, `burger`, `seafood`, `vietnamese`, `cyberpunk`, `organic`, `cafe`, `steakhouse`, `korean-bbq`, `glassmorphism`, `rooftop`). | **Dùng chung 100% cho cả 14 website** |
| 2 | **Cart Service** (`cartService` / `useCart`) | Hợp nhất `useCartEngine.ts` (hỗ trợ `weightKg`, `extraFee`, phân vùng `conceptId`) với `TrattoriaStore` (hỗ trợ `optionGroups`, `kitchenNote`, `slug`). | Cô lập giỏ hàng riêng cho từng mẫu nhà hàng theo khóa `templateId` (giữ tương thích khóa cũ `restaurant_cart_${id}` và `cf_trattoria_cart_v4`). | **Dùng chung 100% cho cả 14 website** |
| 3 | **Order & Checkout Service** (`orderService`) | Kế thừa quy trình tạo & lưu `DraftOrderRecord` đầy đủ (3 hình thức nhận món: Giao tận nơi / Tự lấy / Ăn tại bàn, tự miễn phí hộp khi ăn tại bàn) từ `TrattoriaStore`. | Lưu và truy vấn đơn hàng gắn kèm `templateId` và `userEmail` (nếu đã đăng nhập). | **Dùng chung 100% cho cả 14 website** |
| 4 | **Table Reservation Service** (`bookingService` / `useReservation`) | Hợp nhất `useReservationEngine.ts` + bộ kiểm tra ngày địa phương `date >= today`, kiểm tra khung giờ và sức chứa khu vực ngồi từ `BookingPage.tsx`. | Phân vùng danh sách khu vực ngồi (`seatingZones`) và phiếu đặt bàn theo `templateId`. | **Dùng chung 100% cho cả 14 website** |
| 5 | **Promotion & Voucher Service** (`voucherService`) | Kế thừa bộ kiểm tra mã giảm giá (`percent` / `fixed`, `minOrderAmount`, `status`) từ `TrattoriaStore.tsx`, bổ sung kiểm tra điều kiện danh mục/đăng nhập. | Hỗ trợ cả voucher toàn nền tảng lẫn voucher riêng theo `templateId`. | **Dùng chung 100% cho cả 14 website** |
| 6 | **Member Auth & Profile Service** (`authService` / `useAuth`) | Tách logic `loginLocal`, `registerLocal`, `updateProfile`, `logoutLocal` từ `TrattoriaStore.tsx` thành `shared/auth/` độc lập với giao diện Trattoria. | **Dùng chung 1 tài khoản thành viên xuyên suốt cả 14 website (SSO nội bộ trên trình duyệt)**, đồng thời lọc đúng lịch sử đơn/đặt bàn theo chủ tài khoản. | **Dùng chung 100% cho cả 14 website** |
| 7 | **Review & Contact Service** *(Tùy chọn theo phê duyệt)* | Kích hoạt interface `ReviewItem` có sẵn trong `src/types/concept.ts` và bổ sung lưu trữ cục bộ minh bạch cho form Liên hệ. | Phân vùng danh sách đánh giá và tin nhắn liên hệ theo `templateId`. | **Dùng chung 100% cho cả 14 website** |
| 8 | **I18n, Currency & Theme Utils** (`shared/utils`, `shared/hooks`) | Giữ nguyên `I18nProvider` (`DE / EN / VI`), `formatEur`/`formatVnd`, `useDocumentTheme`, `useReducedMotion`. | Cấu hình ngôn ngữ & tiền tệ đồng nhất toàn nền tảng; `title` và màu nền cập nhật riêng theo từng template. | **Dùng chung 100% cho cả 14 website** |
