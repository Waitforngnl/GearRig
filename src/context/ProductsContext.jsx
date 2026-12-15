import PropTypes from "prop-types";
import { createContext, useContext, useEffect, useState } from "react";
import { PRODUCTS } from "../data/products";
import { fetchProducts } from "../services/productService";

const ProductsContext = createContext({ products: PRODUCTS, loading: false });

export const useProducts = () => useContext(ProductsContext);

export const ProductsProvider = ({ children }) => {
  // Hiển thị ngay dữ liệu mẫu, sau đó thay bằng dữ liệu Firestore nếu có
  const [products, setProducts] = useState(PRODUCTS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchProducts().then((list) => {
      if (!cancelled) {
        setProducts(list);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <ProductsContext.Provider value={{ products, loading }}>
      {children}
    </ProductsContext.Provider>
  );
};

ProductsProvider.propTypes = { children: PropTypes.node.isRequired };
