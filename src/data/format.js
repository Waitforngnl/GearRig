// Định dạng tiền Việt Nam đồng: 29990000 -> "29.990.000₫"
export const formatPrice = (value) => {
  const n = Number(value) || 0;
  return `${n.toLocaleString("vi-VN")}₫`;
};

// Giá niêm yết cũ khi có giảm giá (discount tính theo %)
export const originalPrice = (price, discount) =>
  discount ? Math.round(price / (1 - discount / 100) / 1000) * 1000 : price;
