// CHỖ TRỐNG CHO GIỎ HÀNG. Slice đã được gắn vào store nhưng chưa có nút nào dùng.
// Khi làm giỏ hàng: gọi dispatch(addItem(product)) từ ProductCard/ProductDetail, thêm trang pages/Cart.jsx
// và route "cart" trong App.jsx. Muốn lưu giỏ giữa các lần mở trang thì làm giống cách lưu thành phố trong store.js.
import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'cart',
  initialState: { items: [] }, // [{ id, name, price, image, qty }]
  reducers: {
    addItem(state, { payload }) {
      const found = state.items.find(i => i.id === payload.id);
      if (found) found.qty += 1;
      else state.items.push({ id: payload.id, name: payload.name, price: payload.price, image: payload.image, qty: 1 });
    },
    removeItem(state, { payload: id }) { state.items = state.items.filter(i => i.id !== id); },
    clearCart(state) { state.items = []; },
  },
});

export const { addItem, removeItem, clearCart } = slice.actions;
export default slice.reducer;
