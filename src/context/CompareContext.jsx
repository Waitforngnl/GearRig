import PropTypes from "prop-types";
import { createContext, useContext, useEffect, useState } from "react";

export const MAX_COMPARE = 3;

const CompareContext = createContext();

export const useCompare = () => useContext(CompareContext);

export const CompareProvider = ({ children }) => {
  const [compareItems, setCompareItems] = useState([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("compareItems"));
      if (Array.isArray(saved)) setCompareItems(saved);
    } catch {
      /* bỏ qua dữ liệu hỏng */
    }
  }, []);

  const save = (items) => {
    setCompareItems(items);
    localStorage.setItem("compareItems", JSON.stringify(items));
  };

  const isInCompare = (id) => compareItems.some((i) => i.id === id);

  // Trả về { ok, reason } để UI hiển thị thông báo
  const addToCompare = (item) => {
    if (isInCompare(item.id)) return { ok: true };
    if (compareItems.length >= MAX_COMPARE) {
      return { ok: false, reason: `Chỉ so sánh tối đa ${MAX_COMPARE} sản phẩm.` };
    }
    if (compareItems.length > 0 && compareItems[0].type !== item.type) {
      return {
        ok: false,
        reason: `Chỉ so sánh các sản phẩm cùng loại (${compareItems[0].type}).`,
      };
    }
    save([...compareItems, item]);
    return { ok: true };
  };

  const removeFromCompare = (id) => save(compareItems.filter((i) => i.id !== id));
  const clearCompare = () => save([]);

  return (
    <CompareContext.Provider
      value={{
        compareItems,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isInCompare,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

CompareProvider.propTypes = { children: PropTypes.node.isRequired };
