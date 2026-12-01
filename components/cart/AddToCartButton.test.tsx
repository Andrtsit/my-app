import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import AddToCartButton from "./AddToCartButton";
import { useCartStore } from "@/store/cart";

const product = {
  id: 7,
  title: "Leather Wallet",
  price: 2499,
  imgSrc: "/products/07.png",
};

function renderButton() {
  return render(
    <NextIntlClientProvider
      locale="en"
      messages={{ cart: { add: "Add", addToCart: "Add to cart" } }}
    >
      <AddToCartButton product={product} />
    </NextIntlClientProvider>
  );
}

describe("AddToCartButton", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [], isDelivery: true });
  });

  it("renders a localized label", () => {
    renderButton();
    expect(screen.getByRole("button", { name: /add/i })).toBeInTheDocument();
  });

  it("adds the product to the cart when clicked", async () => {
    const user = userEvent.setup();
    renderButton();

    await user.click(screen.getByRole("button", { name: /add/i }));

    expect(useCartStore.getState().items).toEqual([
      { ...product, quantity: 1 },
    ]);
  });
});
