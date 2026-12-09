# Shopora UI

Phong cách hiện tại là **editorial**: dàn trang như tạp chí thời trang. Ảnh là nội dung chính, chữ ít, khoảng trống rộng, một màu nhấn.

Dùng tài liệu này khi làm trang, component, hoặc chỉnh layout. Giữ đúng hướng này trừ khi được yêu cầu đổi phong cách.

## Nguyên tắc

- Ảnh lớn, chữ ngắn. Tiêu đề không cạnh tranh với ảnh.
- Một màu nhấn. Màu thương mại là `primary` (xanh lá trong token hiện tại). Phần còn lại dùng `background`, `foreground`, `muted`, `border`.
- Bo góc theo vai trò: ảnh và thẻ `rounded-2xl`, điều khiển (nút, ô nhập, badge, avatar) `rounded-full`.
- Viền tóc, không bóng đổ nặng. Header dùng `border-b` và `backdrop-blur`, không `shadow`.
- Cùng một nhịp dọc: section cách nhau `space-y-16`, trang có `px-4` trong `.screen`.

## Chữ

- **Tiêu đề trang và section:** `font-serif`, `tracking-tight`. Trang chính khoảng `text-3xl md:text-5xl`. Section khoảng `text-2xl md:text-4xl`.
- **Kicker:** dòng nhỏ phía trên tiêu đề. `text-xs font-medium tracking-[0.22em] uppercase text-muted-foreground`. Ví dụ: “New season”, “Just in”.
- **Chữ giao diện:** font mặc định (Geist). Nút, giá, nhãn form giữ `text-sm`.
- **Trên ảnh:** chữ trắng. Kicker `text-[11px] tracking-[0.18em] uppercase text-white/75`. Tiêu đề `font-serif text-xl md:text-2xl`.
- Câu ngắn, cụ thể. Tránh đoạn mô tả dài trên banner.

## Màu

Dùng token trong `app/globals.css`, không hard-code xám như `bg-gray-100` hay `text-gray-400` cho UI mới.

| Vai trò | Token |
| --- | --- |
| Nền trang | `bg-background` |
| Chữ | `text-foreground` |
| Chữ phụ, kicker | `text-muted-foreground` |
| Nền phụ, ô tìm kiếm, avatar | `bg-muted` hoặc `bg-muted/70` |
| Viền | `border-border` |
| Nút chính, badge số lượng, giá nhấn | `bg-primary` / `text-primary` |
| Chữ trên ảnh | `text-white` |

Badge giảm giá trên ảnh: `bg-background/90 text-foreground`, pill nhỏ. Hết hàng: `bg-foreground text-background`.

## Layout

- Nội dung nằm trong `.screen` và `px-4`, cùng mép với header.
- Header cao `h-16`, sticky, `z-40`.
- Trang chủ: `mb-16 space-y-16`.
- Lưới sản phẩm: `grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 xl:grid-cols-4`.
- Hero là lưới bento: hai ảnh dọc lớn, các ô còn lại nhỏ hơn, `gap-3`, `rounded-2xl`, `overflow-hidden`.

## Thành phần

### Header

Thanh kính mờ: `border-b border-border/70 bg-background/80 backdrop-blur-xl`.

- Trái: dấu tròn `size-8` với chữ cái, tên `font-serif`. Tên ẩn dưới `sm`.
- Giữa: ô tìm kiếm pill `h-10 rounded-full bg-muted/70`, icon nằm trong ô.
- Phải: icon tròn (theme, giỏ). Nút chữ là outline pill. Trên mobile, nút chữ đổi thành avatar tròn.

### Hero và banner ảnh

Mỗi ô là một `Link` `relative overflow-hidden rounded-2xl`.

- Ảnh `fill` + `object-cover`, hover `scale-105` trong `duration-700`.
- Lớp phủ `bg-linear-to-t from-black/70 via-black/10 to-black/10`.
- Chữ và nút mũi tên nằm `absolute` ở đáy, `p-4 md:p-5`.
- Mũi tên là vòng `size-8 bg-white/15 backdrop-blur`, hover đổi nền trắng chữ đen.

### Section

```tsx
<section className="space-y-6">
  <div className="flex items-end justify-between gap-4">
    <div className="space-y-2">
      <p className="text-muted-foreground text-xs font-medium tracking-[0.22em] uppercase">
        Just in
      </p>
      <h2 className="font-serif text-2xl tracking-tight md:text-4xl">
        Latest additions
      </h2>
    </div>
    <Link href="/shop" className="inline-flex items-center gap-1.5 text-sm font-medium">
      View all
    </Link>
  </div>
</section>
```

Trạng thái trống: khung `rounded-2xl border border-dashed`, chữ giữa, không banner màu lớn.

### Thẻ sản phẩm

- Ảnh `aspect-3/4`, `rounded-2xl`, `bg-muted`, hover scale nhẹ `duration-500`.
- Hành động chính (thêm giỏ) là nút icon tròn nằm trên ảnh, luôn hiện trên mobile.
- Dưới ảnh, theo thứ tự: danh mục (kicker nhỏ), tên một dòng, giá, chấm màu `size-3.5`, size một dòng `text-xs text-muted-foreground` ngăn bằng ` · `.
- Giá gốc gạch ngang dùng `text-muted-foreground`, không dùng xám hard-code.

### Nút và ô nhập

- Nút chính: variant mặc định, pill khi là lời gọi hành động trên trang.
- Nút phụ trên nền thường: `outline` + `rounded-full`.
- Icon trong thanh công cụ: `ghost` + `size="icon"` + `rounded-full`.
- Ô nhập trong header và bộ lọc: `h-10 rounded-full`.

## Chuyển động

Chỉ scale ảnh và đổi màu nút. Thời lượng 500–700ms, `ease-out`. Không làm ảnh nhảy vị trí (`translate` cả khối ảnh).

## Việc nên tránh

- Khối nền xám đặc và bóng đổ cho thẻ.
- Nhiều màu cùng lúc, gradient nhiều màu, hoặc nút bo góc khác nhau trên một hàng.
- Tiêu đề sans đậm cỡ lớn khi đã dùng serif cho trang đó.
- Nhãn size thành từng ô viền riêng trên thẻ catalog.
- Spinner hoặc chữ placeholder luôn hiện trên header.
- Copy dài trên ảnh. Một kicker và một tiêu đề là đủ.
