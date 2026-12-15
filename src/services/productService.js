import { collection, getDocs } from "firebase/firestore";
import { firestore } from "../Auth/firebase";
import { PRODUCTS } from "../data/products";

// Lấy sản phẩm từ Firestore (collection "products").
// Nếu chưa cấu hình Firebase, collection rỗng hoặc lỗi mạng -> dùng dữ liệu mẫu.
export const fetchProducts = async () => {
  if (!firestore) return PRODUCTS;
  try {
    const snapshot = await getDocs(collection(firestore, "products"));
    if (snapshot.empty) return PRODUCTS;
    return snapshot.docs.map((d) => ({
      quantity: 0,
      discount: "",
      stars: 4,
      rates: 0,
      colors: [],
      specs: {},
      warranty: null,
      ...d.data(),
      id: d.id,
    }));
  } catch (error) {
    console.error("Không tải được sản phẩm từ Firestore:", error);
    return PRODUCTS;
  }
};
