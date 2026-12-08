# CURRENT FEATURE AUDIT — BÁO CÁO KIỂM TOÁN CHỨC NĂNG HIỆN TẠI

> **Ngày kiểm toán:** 2026-12-08  
> **Căn cứ kiến trúc:** `PROJECT_OVERVIEW.md` & kiểm tra trực tiếp 100% mã nguồn trong `src/` (89 file)  
> **Nguyên tắc thực hiện:** Chỉ đọc và kiểm chứng mã nguồn thực tế — **không chỉnh sửa code, không xóa file, không cài đặt package, không thiết kế giao diện mới**.

---

## 1. Bảng Ma Trận Tổng Hợp 12 Chức Năng × 6 Nhóm Phân Loại

Do kiến trúc hiện tại tách làm **2 phân hệ song song** — **(A) Hệ thống 10 trang Casa Fiorentina (`src/trattoria/`)** và **(B) 13 mẫu Concept trang đơn (`src/concepts/01..13`)** — bảng dưới đây thể hiện trạng thái thực tế của từng chức năng trên cả hai phân hệ:

> **Chú giải ký hiệu nhóm phân loại:**
> - **[1] Đang hoạt động** (chạy ổn định ở phía Client)
> - **[2] Hoạt động nhưng còn lỗi** (có lỗi logic / lệch state / thiếu ràng buộc dữ liệu)
> - **[3] Chưa hoàn thiện** (mới có một phần luồng hoặc chỉ có trên 1 phân hệ)
> - **[4] Chưa kết nối API** (dùng dữ liệu tĩnh / `localStorage`, chưa gọi Backend)
> - **[5] Chỉ có giao diện giả** (chỉ hiển thị tĩnh hoặc `setTimeout` giả lập không lưu trữ/xử lý thật)
> - **[6] Không tìm thấy trong source code** (hoàn toàn chưa được lập trình)

| STT | Chức năng kiểm tra | Hệ 10 trang Trattoria (`/trang-chu`, `/menu`...) | 13 Concept độc lập (`/demos/01..13`) | Mã phân loại áp dụng |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Đăng nhập** | Hoạt động qua `localStorage`, nhưng lộ lịch sử đơn/bàn chung thiết bị; thiếu quên mật khẩu. | Không có chức năng đăng nhập. | **[2], [3], [4]** *(Trattoria)* / **[6]** *(13 Concepts)* |
| 2 | **Đăng ký** | Hoạt động qua `localStorage` (`btoa`), thiếu xác nhận lại mật khẩu & xác thực Email/OTP. | Không có chức năng đăng ký. | **[1], [3], [4]** *(Trattoria)* / **[6]** *(13 Concepts)* |
| 3 | **Menu (Thực đơn)** | Lọc đa tiêu chí, tìm kiếm 3 ngôn ngữ, sắp xếp giá hoạt động tốt; nút `+ Thêm` bỏ qua tùy chọn bắt buộc. | Lọc danh mục & tìm kiếm từ khóa hoạt động; chưa có sắp xếp giá & lọc khoảng giá chung. | **[1], [2], [4]** *(Trattoria)* / **[1], [3], [4]** *(13 Concepts)* |
| 4 | **Danh mục món ăn** | 6 danh mục + tab Tất cả hoạt động tốt trên cả Desktop & Mobile; tiêu đề ghi "5 chặng" nhưng dữ liệu có 6 nhóm. | Mỗi concept có bộ nút lọc danh mục riêng hoạt động tốt với `useMenuFilter`. | **[1], [2], [4]** *(Trattoria)* / **[1], [4]** *(13 Concepts)* |
| 5 | **Chi tiết món ăn** | Trang `/menu/:slug` đầy đủ ảnh, kính lúp, nhóm tùy chọn, ghép vang; thiếu chặn vượt tồn kho `remainingPortions` & double-click nút Đặt ngay. | Không có trang/modal chi tiết món ăn riêng (chỉ hiển thị trên thẻ món). | **[1], [2], [4]** *(Trattoria)* / **[6]** *(13 Concepts)* |
| 6 | **Giỏ hàng** | Trang `/cart` thêm/tăng/giảm/xóa/lưu `localStorage` tốt; mặc định tính phí hộp mang về trên mọi đơn. | Drawer/Modal giỏ hàng (`useCartEngine`) lưu `localStorage` độc lập theo `conceptId` hoạt động tốt. | **[1], [2], [4]** *(Trattoria)* / **[1], [4]** *(13 Concepts)* |
| 7 | **Đặt hàng (Checkout)** | Lưu đơn nháp cục bộ 3 hình thức nhận; lỗi tính phí hộp mang về cho đơn ăn tại bàn & lệch state `pickupTime`; cổng online báo lỗi chủ đích. | 8/13 concept chỉ nhập SĐT rồi xóa giỏ (không lưu lịch sử đơn); 5/13 concept không có nút chốt đơn (chỉ cuộn xuống đặt bàn). | **[2], [3], [4], [5]** *(Trattoria)* / **[3], [4]** *(13 Concepts)* |
| 8 | **Đặt bàn** | Chọn 4 khu vực, kiểm tra ngày quá khứ & lưu `localStorage`; lỗi không kiểm tra sức chứa bàn theo số khách & khung `20:00` khóa cứng giả. | Form đặt bàn lưu `localStorage`, nhưng **cả 13/13 concept cho phép chọn ngày trong quá khứ** và lệch state mặc định ở một số concept. | **[2], [3], [4], [5]** *(Trattoria)* / **[2], [3], [4]** *(13 Concepts)* |
| 9 | **Khuyến mãi** | Trang `/promotions` sao chép & áp mã vào giỏ hoạt động; lỗi không kiểm tra điều kiện "2 món chính" của `APERITIVO15` và không giới hạn khách chưa đăng nhập cho mã `member`. | Chỉ là các banner/thẻ văn bản quảng cáo tĩnh (trừ `03-street-food` có thanh tích mốc tặng Trà Tắc tự động trong giỏ). | **[1], [2], [4]** *(Trattoria)* / **[5]** *(12 Concepts)*, **[1], [3]** *(`03`)* |
| 10 | **Đánh giá (Reviews)** | Chỉ hiển thị 3 thẻ trích dẫn (`blockquote`) gắn cứng trên `HomePage`; không có form gửi đánh giá hay tính điểm sao. | Chỉ hiển thị vài nhận xét tĩnh trên một số concept; interface `ReviewItem` bị bỏ không (dead code). | **[5], [6]** *(Toàn dự án)* |
| 11 | **Liên hệ** | Hiển thị địa chỉ, giờ mở cửa, bản đồ SVG tĩnh; form gửi liên hệ chỉ chạy `setTimeout(300ms)` rồi xóa chữ, **không lưu vào đâu** và kiểm tra SĐT/Email sơ sài. | Chỉ có dòng thông tin địa chỉ/hotline tĩnh dưới Footer, không có form liên hệ. | **[5], [2], [4]** *(Trattoria)* / **[3]** *(13 Concepts)* |
| 12 | **Quản lý nhà hàng** | Hoàn toàn không có trang Admin, CMS, POS, quản lý món, duyệt đơn, duyệt bàn hay thống kê doanh thu. | Hoàn toàn không có. | **[6]** *(Toàn dự án)* |

---

## 2. Phân Tích Chi Tiết 12 Chức Năng Trong Source Code

### 2.1. Đăng nhập (`Login`)
- **Vị trí mã nguồn:** `src/trattoria/pages/AccountPage.tsx` (dòng 34–46, 95–173) & `src/trattoria/context/TrattoriaStore.tsx` (`loginLocal`, dòng 326–349).
- **Cơ chế thực tế:** Kiểm tra định dạng email có `@`, mật khẩu `>= 6` ký tự, đối chiếu với mảng tài khoản lưu tại `localStorage['cf_trattoria_accounts_v4']` (so khớp chuỗi `btoa(encodeURIComponent(password))`) sau độ trễ mô phỏng `240ms`, rồi lưu hồ sơ vào `localStorage['cf_trattoria_user_v4']`.
- **Lỗi & Hạn chế phát hiện:**
  1. **Lỗi rò rỉ dữ liệu chéo tài khoản (`[Nhóm 2]`):** Trong `TrattoriaStore.tsx`, danh sách `draftOrders` (`cf_trattoria_orders_v4`) và `bookings` (`cf_trattoria_bookings_v4`) lưu chung toàn trình duyệt, không gắn `userId`/`email` chủ sở hữu và không lọc theo `user.email`. Khi Tài khoản A đăng xuất và Tài khoản B đăng nhập trên cùng trình duyệt, Tài khoản B nhìn thấy toàn bộ đơn hàng và lịch đặt bàn của Tài khoản A tại `AccountPage.tsx` (dòng 283 & 323).
  2. **Thiếu tính năng xác thực thiết yếu (`[Nhóm 3]`):** Không có chức năng *Quên mật khẩu*, *Đổi mật khẩu*, *Ghi nhớ phiên có thời hạn (Token/JWT)*, hoặc đăng nhập mạng xã hội.
  3. **Phạm vi bao phủ (`[Nhóm 6 trên 13 Concepts]`):** Cả 13 mẫu nhà hàng trong `src/concepts/` đều chưa có giao diện hay nút Đăng nhập.
  4. **Kết nối dữ liệu (`[Nhóm 4]`):** Chưa kết nối API xác thực Backend.

### 2.2. Đăng ký (`Register`)
- **Vị trí mã nguồn:** `src/trattoria/pages/AccountPage.tsx` (dòng 108–129) & `src/trattoria/context/TrattoriaStore.tsx` (`registerLocal`, dòng 351–390).
- **Cơ chế thực tế:** Kiểm tra họ tên (`>= 2` ký tự), regex Email, regex SĐT quốc tế/Việt/Đức (`0`, `+84`, `+49`...), mật khẩu (`>= 6` ký tự), chặn trùng email đã tồn tại trong `localStorage`, tự động gán hạng `'Famiglia Member'` và đăng nhập ngay sau khi tạo.
- **Hạn chế phát hiện:**
  - **Chưa hoàn thiện (`[Nhóm 3]`):** Không có ô *Nhập lại mật khẩu xác nhận*, không có bước xác minh Email/SĐT (OTP), mật khẩu chỉ mã hóa Base64 mô phỏng phía trình duyệt (`btoa`). Không thể đổi Email sau khi đăng ký.
  - **Không tồn tại trên 13 Concepts (`[Nhóm 6]`)** và **chưa nối API (`[Nhóm 4]`)**.

### 2.3. Menu (`Thực đơn, Tìm kiếm, Lọc & Sắp xếp`)
- **Vị trí mã nguồn:**
  - Hệ 10 trang: `src/trattoria/pages/MenuPage.tsx` + `src/trattoria/data/trattoriaData.ts` (16 món).
  - Hệ 13 concepts: `src/hooks/useMenuFilter.ts` + mảng `*_DISHES` nội bộ trong từng file `src/concepts/*/*Page.tsx`.
- **Điểm hoạt động tốt (`[Nhóm 1]`):**
  - Tìm kiếm không dấu xuyên suốt **3 ngôn ngữ (`VI / DE / EN`)** nhờ `getTrilingualSearchBlob` (`I18nContext.tsx`).
  - Tại `MenuPage.tsx`: Lọc kết hợp theo danh mục, 3 khoảng giá (`< 10€`, `10€–16€`, `> 16€`), trạng thái phục vụ (`available`, `limited`, `sold_out`), chế độ ăn chay (`onlyVeg`), sắp xếp giá tăng/giảm, khóa nút đặt khi `sold_out`, và có Empty State kèm nút xóa bộ lọc.
- **Lỗi & Hạn chế phát hiện:**
  1. **Nút thêm nhanh bỏ qua tùy chọn bắt buộc (`[Nhóm 2]`):** Cả `quickAdd` tại `MenuPage.tsx` (dòng 84–96) và `handleQuickAdd` tại `HomePage.tsx` (dòng 40–51) đều đẩy thẳng món vào giỏ với `selectedOptionsLabel: 'Tiêu chuẩn Trattoria'`, bỏ qua các nhóm `optionGroups` có cờ `required: true` trong `trattoriaData.ts` (ví dụ chọn loại sợi mì hoặc khẩu phần).
  2. **Không đồng bộ tính năng lọc nâng cao sang 13 Concepts (`[Nhóm 3]`):** `useMenuFilter.ts` dùng cho 13 concept mới chỉ hỗ trợ lọc theo `category`, 1 `activeTag` và `searchQuery` — chưa hỗ trợ lọc khoảng giá, lọc trạng thái còn/hết món hay sắp xếp theo giá.
  3. **Dữ liệu tĩnh (`[Nhóm 4]`):** Toàn bộ thực đơn đọc từ hằng số TypeScript, chưa lấy từ API.

### 2.4. Danh mục món ăn (`Categories`)
- **Vị trí mã nguồn:** `TRATTORIA_CATEGORIES` (`src/trattoria/data/trattoriaData.ts`, dòng 18–26), `MenuPage.tsx` (thanh trượt ngang Mobile dòng 120–130 & cột trái Desktop dòng 164–179), và các mảng danh mục riêng trong 13 concept.
- **Điểm hoạt động tốt (`[Nhóm 1]`):** Chuyển đổi mượt mà, đồng bộ trạng thái active giữa thanh chip Mobile và Sidebar Desktop.
- **Lỗi nhỏ về nội dung hiển thị (`[Nhóm 2]`):** Giao diện `MenuPage.tsx` và `TrattoriaLayout.tsx` nhiều chỗ ghi *"Thực Đơn 5 Chặng Chuẩn Ý"*, trong khi `TRATTORIA_CATEGORIES` thực tế có **6 nhóm danh mục chuyên biệt** (`antipasti`, `primi`, `pizza`, `secondi`, `dolci`, `vino`) cộng với tab `all`.
- **Chưa kết nối API (`[Nhóm 4]`).**

### 2.5. Chi tiết món ăn (`Food Detail`)
- **Vị trí mã nguồn:** `src/trattoria/pages/FoodDetailPage.tsx` (`/menu/:slug`).
- **Điểm hoạt động tốt (`[Nhóm 1]`):**
  - Xử lý đúng URL động `:slug`, có màn hình báo lỗi thân thiện khi `slug` không tồn tại (dòng 46–63).
  - Có thư viện chuyển đổi nhiều góc ảnh kèm kính lúp phóng đại `DishZoomLens`, thông tin thời gian chế biến, `kcal`, câu chuyện nguồn gốc, danh sách nguyên liệu, cảnh báo dị ứng (`allergens`), chọn biến thể radio, checkbox ghép đôi rượu vang Sommelier, ghi chú riêng cho bếp, gợi ý 3 món cùng danh mục và thanh đặt món cố định dưới đáy màn hình Mobile.
- **Lỗi & Hạn chế phát hiện:**
  1. **Không kiểm tra giới hạn tồn kho `remainingPortions` (`[Nhóm 2]`):** Các món có `availability: 'limited'` (VD: `cf-04` chỉ còn `remainingPortions: 6`) vẫn cho phép khách bấm `+` tăng số lượng lên hàng chục phần hoặc thêm lặp lại vượt quá số suất còn lại.
  2. **Thiếu khóa chống bấm đúp ở nút "Đặt Món Ngay →" (`[Nhóm 2]`):** Tại `FoodDetailPage.tsx` dòng 372–378, nút `"Đặt Món Ngay →"` gọi `handleAdd(true)` (có `setTimeout` 220ms) nhưng không gắn `disabled={addingState === 'loading'}`, cho phép nhấp đúp tạo 2 lần món trong giỏ trước khi chuyển sang `/cart`.
  3. **Hoàn toàn vắng mặt trên 13 Concepts (`[Nhóm 6 trên 13 Concepts]`):** Không một concept nào trong `src/concepts/01..13` có trang chi tiết món ăn hoặc popup xem thành phần/dị ứng/kính lúp món ăn.

### 2.6. Giỏ hàng (`Cart`)
- **Vị trí mã nguồn:**
  - Hệ 10 trang: `src/trattoria/pages/CartPage.tsx` + `TrattoriaStore.tsx` (`K_CART = 'cf_trattoria_cart_v4'`).
  - Hệ 13 concepts: `src/hooks/useCartEngine.ts` (`restaurant_cart_${conceptId}`) + Drawer/Modal riêng trên từng trang concept.
- **Điểm hoạt động tốt (`[Nhóm 1]`):**
  - Phân tách dòng giỏ hàng chính xác theo tổ hợp `dishId + tùy chọn + ghi chú bếp` (Trattoria) hoặc `dishId + optionSummary + weightKg` (13 Concepts, hỗ trợ cả tính tiền hải sản theo số kg nhân đơn giá + phụ phí sốt).
  - Tăng/giảm số lượng (tự xóa khi về `0`), xóa từng dòng, xóa toàn bộ giỏ, lưu bền vững qua `localStorage`, hiệu ứng nảy huy hiệu giỏ hàng và Toast thông báo khi thêm món.
- **Lỗi & Hạn chế phát hiện:**
  - **Hai kho giỏ hàng tách rời (`[Nhóm 3]`):** `TrattoriaStore` và `useCartEngine` dùng hai cấu trúc dữ liệu khác nhau (`TrattoriaCartItem` vs `CartEntry`). Đặc biệt, concept `06-italian-restaurant` cũng mang thương hiệu *Casa Fiorentina* nhưng giỏ hàng của `/demos/06-italian-restaurant` không đồng bộ với giỏ hàng của `/cart`.
  - **Áp cứng phí hộp giữ nhiệt ngay tại `/cart` (`[Nhóm 2]`):** `CartPage.tsx` (dòng 28) luôn cộng `packagingFee = 15000` (`0,60 €`) dù khách chưa chọn hình thức ăn tại bàn hay mang về.

### 2.7. Đặt hàng & Thanh toán (`Order & Checkout`)
- **Vị trí mã nguồn:**
  - Hệ 10 trang: `src/trattoria/pages/CheckoutPage.tsx` (`/checkout`) + `TrattoriaStore.tsx` (`createDraftOrder`).
  - Hệ 13 concepts: `useCartEngine.ts` (`submitOrder`, dòng 53–68) trong 8 concept; 5 concept còn lại không dùng.
- **Lỗi, Chưa hoàn thiện & Giao diện giả phát hiện:**
  1. **Lỗi tính phí hộp đóng gói mang về cho khách ăn tại bàn (`[Nhóm 2]`):** Tại `CheckoutPage.tsx` (dòng 42–45), khi khách chọn tab `fulfillmentType === 'dine_in_table'` (*"Dùng Tại Bàn Đã Đặt"*), hệ thống chỉ miễn `deliveryFee` nhưng **vẫn cộng `packagingFee = 15000` ("Đóng gói giữ nhiệt")** vào tổng tiền thanh toán!
  2. **Lỗi lệch giá trị state mặc định `pickupTime` (`[Nhóm 2]`):** Tại `CheckoutPage.tsx` dòng 30, `pickupTime` khởi tạo là `'Trong 30 phút tới'`, nhưng thẻ `<select>` (dòng 319) lại có `<option>` đầu tiên là `'Trong 25 – 30 phút tới'`. Nếu khách chọn Tự đến lấy mà không chạm vào dropdown, giao diện hiển thị `'Trong 25 – 30 phút tới'` nhưng đơn lưu giá trị `'Trong 30 phút tới'`.
  3. **Tùy chọn cổng thanh toán trực tuyến giả lập lỗi (`[Nhóm 5 & Nhóm 4]`):** Tùy chọn `ONLINE_GATEWAY_UNAVAILABLE` (*VNPay / Stripe*) được thiết kế cố định để bắn thông báo lỗi `ERR_NO_PAYMENT_BACKEND` (dòng 133–138), chưa có tích hợp cổng thanh toán thật.
  4. **Đặt hàng trên 13 Concepts mới dừng ở mức sơ khai (`[Nhóm 3]`):**
     - **8/13 concept** (`02, 03, 08, 09, 10, 11, 12, 13`): Chỉ có duy nhất 1 ô nhập Số điện thoại trong Drawer/Modal rồi gọi `cart.submitOrder(phone)` để sinh mã ngẫu nhiên `ORD-...` trên RAM — **thiếu họ tên, thiếu địa chỉ giao hàng, thiếu phương thức thanh toán, và không lưu lịch sử đơn hàng vào `localStorage`** (tải lại trang là mất mã đơn).
     - **5/13 concept** (`01-luxury`, `04-japanese`, `05-seafood`, `06-italian`, `07-tropical`): **Không có chức năng đặt hàng/chốt đơn giỏ hàng** — nút hành động trong giỏ chỉ đóng drawer và cuộn trang xuống form Đặt bàn (`scrollToSection('dat-ban')`), thậm chí ở các mẫu `04, 05, 06, 07` danh sách món trong giỏ cũng không được đính kèm vào ghi chú đặt bàn.

### 2.8. Đặt bàn (`Table Reservation / Booking`)
- **Vị trí mã nguồn:**
  - Hệ 10 trang: `src/trattoria/pages/BookingPage.tsx` (`/booking`) + `TrattoriaStore.tsx` (`createBooking`).
  - Hệ 13 concepts: `src/hooks/useReservationEngine.ts` + khu vực `#dat-ban` / `#dat-cho` của từng concept.
- **Điểm hoạt động tốt (`[Nhóm 1]`):** Cho phép chọn khu vực ngồi trực quan, chọn ngày, giờ, số khách, ghi chú và lưu lịch sử phiếu hẹn vào `localStorage`.
- **Lỗi & Giao diện giả phát hiện:**
  1. **Lỗi cho phép đặt bàn ngày trong quá khứ trên toàn bộ 13 Concepts (`[Nhóm 2 — Nghiêm trọng]`):** Trong `useReservationEngine.ts` (dòng 65–68), hàm `submitReservation` chỉ kiểm tra `if (!form.date)` mà **không kiểm tra `form.date < today`**, đồng thời toàn bộ 13 thẻ `<input type="date">` trong `src/concepts/` đều thiếu thuộc tính `min={today}`. Người dùng có thể đặt bàn cho năm 2020 và hệ thống vẫn báo thành công!
  2. **Lỗi lệch múi giờ UTC khi lấy ngày hôm nay (`[Nhóm 2]`):** `useReservationEngine.ts` (dòng 16) dùng `new Date().toISOString().slice(0, 10)` theo giờ UTC thay vì giờ địa phương, dẫn đến trong khung 00:00 – 06:59 sáng (giờ Việt Nam UTC+7), ngày mặc định bị lùi về **ngày hôm qua**.
  3. **Lỗi lệch giá trị mặc định `<select>` ở một số Concept (`[Nhóm 2]`):**
     - `01-luxury-fine-dining` (`LuxuryFineDiningPage.tsx` dòng 524–530): State mặc định `timeSlot` từ hook là `'19:00'`, nhưng `<select>` chỉ có 2 option `'18:00'` và `'20:30'`. Nếu không đổi dropdown, phiếu xác nhận in ra lúc `'19:00'` (ca không tồn tại).
     - `05-seafood-restaurant` (`SeafoodRestaurantPage.tsx` dòng 585–592): State mặc định `guests` từ hook là `2`, nhưng `<select>` chỉ cho chọn `[4, 6, 10, 20, 40]`. Nếu không đổi dropdown, giao diện hiện `Đoàn 4 hành khách` nhưng phiếu xuất ra `2 khách`.
  4. **Lỗi không kiểm tra sức chứa khu vực ngồi tại `BookingPage.tsx` (`[Nhóm 2]`):** Khách có thể chọn `16 khách` cho `"Bàn Góc Nến Cạnh Hầm Rượu Vang"` (sức chứa ghi rõ `2 – 4 khách`) hoặc chọn `1 khách` cho `"Phòng Riêng Firenze Salon (VIP)"` (`8 – 18 khách`) mà không có cảnh báo hay chặn hợp lệ.
  5. **Khung giờ kín bàn giả lập tĩnh (`[Nhóm 5]`):** Tại `BookingPage.tsx` dòng 45, khung giờ `20:00 (Đã kín bàn)` bị khóa cứng (`full: true`) cho mọi ngày bất kể tương lai xa, trong khi các khung giờ khác đặt bao nhiêu lần cũng không bao giờ chuyển sang kín bàn.
  6. **Chưa có chức năng Hủy hoặc Đổi lịch đặt bàn (`[Nhóm 3 / Nhóm 6]`).**

### 2.9. Khuyến mãi & Mã giảm giá (`Promotions & Vouchers`)
- **Vị trí mã nguồn:** `src/trattoria/pages/PromotionPage.tsx` (`/promotions`), `CartPage.tsx`, `TrattoriaStore.tsx` (dòng 225–297) & `TRATTORIA_VOUCHERS` (`trattoriaData.ts`, dòng 513–564).
- **Điểm hoạt động tốt (`[Nhóm 1]`):** Lọc danh sách voucher theo tab, sao chép mã vào clipboard, áp mã trực tiếp vào giỏ, tự động ngưng trừ tiền kèm cảnh báo `voucherMinWarning` khi khách giảm số lượng món trong giỏ xuống dưới mức tối thiểu.
- **Lỗi & Hạn chế phát hiện:**
  1. **Thiếu kiểm tra điều kiện danh mục món của mã `APERITIVO15` (`[Nhóm 2]`):** Mô tả mã `APERITIVO15` quy định *"Khi giỏ hàng có từ 2 món chính (Pasta / Pizza / Steak) từ 24,00 €"*, nhưng `TrattoriaStore.tsx` chỉ kiểm tra `subtotal >= 600000` — khách chỉ mua rượu vang hoặc tráng miệng đủ 24€ vẫn được giảm 15%.
  2. **Thiếu kiểm tra đăng nhập cho mã thành viên `FAMIGLIA5` & giới hạn lượt dùng (`[Nhóm 2 / Nhóm 3]`):** Mã thuộc nhóm `member` hoặc mã chào bạn mới `NONNA2EUR` có thể áp dụng không giới hạn số lần ngay cả khi chưa đăng nhập.
  3. **Trên 13 Concepts (`[Nhóm 5]`):** Hầu hết các mục `#uu-dai` chỉ là khối banner giới thiệu combo/giờ vàng tĩnh có nút cuộn xuống đặt bàn, không có hệ thống nhập/áp mã voucher vào `useCartEngine` (ngoại trừ `03-street-food` có thanh tiến trình tự động mở khóa ghi chú *"Kèm Quà Trà Tắc 1L"* khi tổng giỏ đạt mốc).

### 2.10. Đánh giá (`Reviews & Ratings`)
- **Vị trí mã nguồn:**
  - `src/types/concept.ts` (dòng 70–78: `export interface ReviewItem` — **không có file nào import**).
  - `src/trattoria/pages/HomePage.tsx` (dòng 332–380: 3 thẻ `blockquote` gắn cứng).
  - Một số trang concept (`01-luxury`, `05-seafood`, `06-italian`...) có 2–3 thẻ trích dẫn tĩnh.
- **Đánh giá thực trạng (`[Nhóm 5 & Nhóm 6]`):**
  - **Chỉ có giao diện trưng bày tĩnh (`[Nhóm 5]`):** Hiển thị cố định 5 ngôi sao SVG và lời khen viết sẵn trong mảng hằng số.
  - **Chức năng đánh giá tương tác không tồn tại (`[Nhóm 6]`):** Không có biểu mẫu viết đánh giá, không có chấm sao, không có đánh giá theo từng món ăn tại `/menu/:slug`, không tính điểm trung bình động, không có lưu trữ hay kiểm duyệt đánh giá.

### 2.11. Liên hệ (`Contact`)
- **Vị trí mã nguồn:** `src/trattoria/pages/ContactPage.tsx` (`/contact`) & phần Footer của 13 trang Concept.
- **Đánh giá thực trạng (`[Nhóm 5, Nhóm 2, Nhóm 3, Nhóm 4]`):**
  - **Biểu mẫu gửi liên hệ chỉ là giao diện giả (`[Nhóm 5]`):** Tại `ContactPage.tsx` (dòng 35–40), khi nhấn *"Gửi Thông Tin Liên Hệ"*, hàm `handleSend` chỉ chạy `setTimeout(..., 300)` rồi bật cờ `sentDone = true` và xóa trắng ô `message` — **dữ liệu lời nhắn không được gửi đi đâu và cũng không được lưu vào `localStorage`**.
  - **Lỗi kiểm tra dữ liệu liên hệ lỏng lẻo (`[Nhóm 2]`):** Điều kiện `emailOrPhone.trim().length < 6` (dòng 26) chấp nhận mọi chuỗi ký tự vô nghĩa từ 6 ký tự trở lên (ví dụ `"abcdef"`), không kiểm tra định dạng Email hay Số điện thoại hợp lệ.
  - **Bản đồ chỉ đường tĩnh (`[Nhóm 5]`):** Sử dụng hình vẽ `<svg>` minh họa đường phố Thảo Điền kèm 1 liên kết ngoài mở sang tab OpenStreetMap.
  - **Trên 13 Concepts (`[Nhóm 3]`):** Chỉ hiển thị địa chỉ, giờ mở cửa và số hotline dạng văn bản tĩnh ở `<footer>`, không có trang hay form liên hệ.

### 2.12. Quản lý nhà hàng (`Restaurant Management / Admin / CMS / POS`)
- **Vị trí mã nguồn:** Đã quét toàn bộ 89 file trong `src/` — **0 file hiện hữu**.
- **Đánh giá thực trạng (`[Nhóm 6 — Không tìm thấy trong source code]`):**
  Toàn bộ các phân hệ quản trị vận hành nhà hàng đều chưa tồn tại trong dự án, bao gồm:
  1. Trang đăng nhập Quản trị viên / Nhân viên & phân quyền (`Admin / Manager / Chef / Staff`).
  2. Quản lý Thực đơn & Danh mục (`CRUD` món ăn, chỉnh giá, cập nhật số lượng tồn `remainingPortions`, bật/tắt trạng thái hết món `sold_out`).
  3. Quản lý Đơn đặt hàng (`Order Management / Kitchen Display`: tiếp nhận đơn mới, đổi trạng thái *Chờ xác nhận → Đang chế biến → Đang giao → Hoàn tất / Hủy*).
  4. Quản lý Đặt bàn & Sơ đồ bàn (`Table & Reservation Management`: duyệt/hủy phiếu đặt bàn, xếp bàn theo sức chứa, khóa/mở khung giờ thực tế).
  5. Quản lý Khuyến mãi & Voucher (`CRUD` mã giảm giá, giới hạn số lượt sử dụng, thời hạn hiệu lực).
  6. Quản lý Đánh giá khách hàng & Hộp thư Liên hệ.
  7. Bảng điều khiển Thống kê & Báo cáo doanh thu (`Analytics Dashboard`).

### 2.13. Ghi nhận thêm: Các chức năng phụ trợ toàn cục đang hoạt động tốt (`[Nhóm 1]`)
Ngoài 12 chức năng nghiệp vụ nêu trên, mã nguồn hiện có 3 chức năng nền tảng hoạt động ổn định:
1. **Hệ thống Đa ngôn ngữ tự động 3 thứ tiếng (`DE / EN / VI`)** tại `src/i18n/` + `LanguageSwitcher.tsx` (lưu `localStorage`, hỗ trợ `?lang=`, dịch tự động DOM & hỗ trợ tìm kiếm món đa ngôn ngữ).
2. **Bộ quy đổi & định dạng tiền tệ Euro (`EUR €`)** tại `src/hooks/useDocumentTheme.ts` (`1 € = 25.000`).
3. **Cổng trưng bày `DesignGalleryPage` (`/`) & Thanh chuyển mẫu kéo-thả `DemoNavigatorBar`** (lưu tọa độ `sessionStorage`).

---

## 3. Tổng Hợp Phân Loại Theo Đúng 6 Nhóm Yêu Cầu

### Nhóm 1 — Chức năng đang hoạt động (Client-side hoạt động đúng thiết kế)
1. Hiển thị, lọc danh mục, lọc chay, lọc khoảng giá, lọc trạng thái còn/hết món, sắp xếp giá và tìm kiếm món ăn không dấu 3 ngôn ngữ trên trang `/menu`.
2. Xem chi tiết món ăn (`/menu/:slug`) kèm kính lúp phóng ảnh, chọn biến thể, ghép đôi rượu vang, ghi chú bếp và gợi ý món liên quan.
3. Thêm/sửa số lượng/xóa món trong Giỏ hàng trên cả hệ 10 trang (`TrattoriaStore`) và 13 Concept (`useCartEngine`, bao gồm tính giá theo Kg & phụ phí sốt ở mẫu Hải sản), tự động lưu bền vững vào `localStorage`.
4. Sao chép mã giảm giá, áp mã/gỡ mã và tự động cảnh báo khi tổng giỏ hàng tụt xuống dưới mức tối thiểu trên hệ Trattoria (`/promotions`, `/cart`).
5. Xem trang Giới thiệu (`/about`) kèm bộ lọc thư viện ảnh không gian và Lightbox phóng lớn ảnh (hỗ trợ phím `Escape`).
6. Chuyển đổi ngôn ngữ tức thì (`DE / EN / VI`), định dạng giá `EUR (€)`, lọc bộ sưu tập tại `DesignGalleryPage` và điều hướng nhanh bằng thanh nổi `DemoNavigatorBar`.

### Nhóm 2 — Chức năng hoạt động nhưng còn lỗi
1. **Đặt bàn trên cả 13 Concept (`useReservationEngine.ts` + 13 file `*Page.tsx`):** Cho phép đặt bàn vào **ngày trong quá khứ** (thiếu kiểm tra `date < today` và thiếu `min={today}`) và lấy ngày mặc định theo múi giờ UTC thay vì giờ địa phương.
2. **Đặt bàn ở Concept `01-luxury` & `05-seafood`:** Lệch giá trị khởi tạo state (`timeSlot = '19:00'`, `guests = 2`) so với danh sách `<option>` thực tế của thẻ `<select>`, khiến khách không chạm vào dropdown sẽ lưu sai ca giờ hoặc sai số lượng khách.
3. **Đặt bàn tại `/booking` (`BookingPage.tsx`):** Không kiểm tra số lượng khách (`guests`) so với sức chứa tối thiểu/tối đa của khu vực bàn (`seatingArea`).
4. **Thanh toán tại `/checkout` & Giỏ hàng `/cart`:** Tính cả phí *"Hộp giữ nhiệt giấy Kraft"* (`15.000` / `0,60 €`) cho đơn chọn hình thức **Dùng tại bàn đã đặt (`dine_in_table`)**; lệch chuỗi khởi tạo state `pickupTime` (`'Trong 30 phút tới'` vs `'Trong 25 – 30 phút tới'`).
5. **Tài khoản thành viên (`/account` & `TrattoriaStore.tsx`):** Lịch sử đơn hàng và lịch đặt bàn không gắn định danh tài khoản người tạo, gây **rò rỉ lịch sử đơn/bàn giữa các tài khoản khác nhau** đăng nhập trên cùng trình duyệt.
6. **Thực đơn & Chi tiết món (`/menu`, `/trang-chu`, `/menu/:slug`):** Nút thêm nhanh (`+ Thêm` / `+ Giỏ`) bỏ qua các nhóm tùy chọn bắt buộc (`required: true`); không chặn đặt số lượng vượt quá `remainingPortions`; nút *"Đặt Món Ngay →"* thiếu khóa `disabled` khi đang xử lý (`220ms`) dễ gây nhân đôi món khi nhấp đúp; tiêu đề ghi *"5 chặng"* nhưng dữ liệu có 6 danh mục.
7. **Khuyến mãi (`TrattoriaStore.tsx`):** Mã `APERITIVO15` không kiểm tra điều kiện bắt buộc *"có từ 2 món chính (Pasta / Pizza / Steak)"* như mô tả; mã `FAMIGLIA5` không kiểm tra trạng thái đăng nhập thành viên.
8. **Form Liên hệ (`/contact`):** Kiểm tra trường Email/SĐT quá lỏng (`length >= 6`), chấp nhận chuỗi bất kỳ không phải Email hay SĐT.

### Nhóm 3 — Chức năng chưa hoàn thiện
1. **Luồng Đặt hàng trên 13 Concept độc lập:** 8/13 concept chỉ cho nhập mỗi SĐT (thiếu tên, địa chỉ, hình thức nhận, thanh toán và không lưu lịch sử đơn); 5/13 concept (`01, 04, 05, 06, 07`) hoàn toàn không có nút chốt đơn giỏ hàng mà chỉ cuộn xuống khu vực đặt bàn.
2. **Đồng bộ kiến trúc dữ liệu dùng chung:** Tồn tại 2 hệ thống state & model tách biệt (`TrattoriaStore` vs `useCartEngine`/`useReservationEngine`), chưa thống nhất thành tầng dịch vụ dữ liệu chung cho toàn bộ các mẫu nhà hàng.
3. **Quản lý vòng đời Đơn hàng & Đặt bàn của khách:** Khách hàng chưa thể hủy đơn, hủy lịch đặt bàn, đổi giờ hẹn hoặc theo dõi tiến trình xử lý sau khi tạo.
4. **Xác thực thành viên:** Chưa có xác nhận mật khẩu khi đăng ký, quên mật khẩu, đổi mật khẩu, xác thực OTP/Email.
5. **Bộ lọc thực đơn trên 13 Concept:** Mới có lọc danh mục + 1 tag + tìm kiếm, chưa có lọc khoảng giá và sắp xếp giá như hệ Trattoria.

### Nhóm 4 — Chức năng chưa kết nối API
- **100% các chức năng nghiệp vụ** trong dự án hiện tại đều **chưa kết nối API Backend** (0 lệnh `fetch` / `axios` / `WebSocket`), bao gồm:
  - Đăng nhập, Đăng ký, Cập nhật hồ sơ thành viên.
  - Tải danh sách Danh mục, Thực đơn, Chi tiết món ăn và Tồn kho theo ngày.
  - Đồng bộ Giỏ hàng, Tạo đơn đặt hàng, Thanh toán trực tuyến.
  - Kiểm tra bàn trống theo thời gian thực & Gửi yêu cầu Đặt bàn.
  - Xác thực & đổi Mã khuyến mãi.
  - Tải/Gửi Đánh giá và Gửi biểu mẫu Liên hệ.

### Nhóm 5 — Chức năng chỉ có giao diện giả
1. **Biểu mẫu Gửi Liên Hệ (`ContactPage.tsx`):** Chỉ chạy `setTimeout` 300ms rồi hiện thông báo thành công giả lập, dữ liệu bị hủy ngay trong bộ nhớ (không lưu `localStorage`, không gọi API).
2. **Khu vực Đánh Giá Khách Hàng (`HomePage.tsx` & các trang Concept):** Chỉ render các thẻ trích dẫn và 5 ngôi sao viết cứng trong code.
3. **Trạng thái khung giờ `"20:00 (Đã kín bàn)"` (`BookingPage.tsx`):** Gắn cứng `full: true` trong mảng hằng số cho mọi ngày trong năm, không phản ánh dữ liệu đặt bàn thực tế.
4. **Tùy chọn Thanh toán trực tuyến VNPay / Stripe (`CheckoutPage.tsx`):** Chỉ là radio button dùng để minh họa thông báo chặn lỗi `ERR_NO_PAYMENT_BACKEND`.
5. **Bản đồ vị trí nhà hàng (`ContactPage.tsx`):** Hình vẽ minh họa SVG tĩnh kèm link mở trang ngoài.
6. **Khu vực Ưu đãi/Combo trên 12/13 trang Concept:** Chỉ là thẻ/banner văn bản giới thiệu tĩnh, không có mã voucher hay logic giảm trừ vào giỏ hàng.

### Nhóm 6 — Chức năng không tìm thấy trong source code
1. **Toàn bộ hệ thống Quản lý nhà hàng (Admin / CMS / POS / Kitchen Portal):** Quản trị thực đơn, quản lý đơn hàng, quản lý đặt bàn/sơ đồ bàn, quản lý khuyến mãi, quản lý tài khoản/phân quyền nhân sự, quản lý liên hệ/đánh giá và báo cáo thống kê doanh thu.
2. **Hệ thống gửi & chấm điểm Đánh giá (Review Submission & Dish Rating):** Không có trên toàn dự án (`ReviewItem` trong `src/types/concept.ts` là dead code không nơi nào sử dụng).
3. **Trang/Modal Chi tiết món ăn, Trang Đăng nhập/Đăng ký/Tài khoản, Kho Voucher và Form Liên hệ trên 13 mẫu Concept độc lập** (`src/concepts/01..13`).
4. **Chức năng Quên mật khẩu / Đổi mật khẩu / Hủy đơn hàng / Hủy hoặc dời lịch đặt bàn.**
