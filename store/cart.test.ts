import { beforeEach, describe, expect, it } from "vitest";
import { selectCount, selectTotal, useCartStore } from "./cart";

const hoodie = {
  id: 1,
  title: "Classic Hoodie",
  price: 1999,
  imgSrc: "/products/01.png",
};

const mug = {
  id: 9,
  title: "Coffee Mug",
  price: 999,
  imgSrc: "/products/09.png",
};

describe("cart store", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [], isDelivery: true });
  });

  it("adds a new item with quantity one", () => {
    useCartStore.getState().addItem(hoodie);

    expect(useCartStore.getState().items).toEqual([
      { ...hoodie, quantity: 1 },
    ]);
  });

  it("increments quantity instead of duplicating an existing item", () => {
    const { addItem } = useCartStore.getState();
    addItem(hoodie);
    addItem(hoodie);

    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0].quantity).toBe(2);
  });

  it("removes an item when quantity drops to zero", () => {
    const { addItem, setQuantity } = useCartStore.getState();
    addItem(hoodie);
    setQuantity(hoodie.id, 0);

    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("updates quantities and removes items", () => {
    const { addItem, setQuantity, removeItem } = useCartStore.getState();
    addItem(hoodie);
    addItem(mug);
    setQuantity(hoodie.id, 4);

    expect(useCartStore.getState().items[0].quantity).toBe(4);

    removeItem(mug.id);
    expect(useCartStore.getState().items.map((item) => item.id)).toEqual([
      hoodie.id,
    ]);
  });

  it("computes count and total in cents", () => {
    const { addItem, setQuantity } = useCartStore.getState();
    addItem(hoodie);
    addItem(mug);
    setQuantity(hoodie.id, 3);

    expect(selectCount(useCartStore.getState())).toBe(4);
    expect(selectTotal(useCartStore.getState())).toBe(1999 * 3 + 999);
  });

  it("toggles order type and clears the cart", () => {
    const { addItem, toggleOrderType, clear } = useCartStore.getState();
    addItem(hoodie);

    expect(useCartStore.getState().isDelivery).toBe(true);
    toggleOrderType();
    expect(useCartStore.getState().isDelivery).toBe(false);

    clear();
    expect(useCartStore.getState().items).toHaveLength(0);
  });
});
