"use client";

import Link from "next/link";
import { useCart } from "@/components/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Logo / Brand */}
        <Link href="/" className="text-xl font-bold">
          PS Store
        </Link>

        {/* Links */}
        <div className="flex items-center gap-4 text-sm">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <Link href="/products" className="hover:underline">
            Products
          </Link>
          <Link href="/cart" className="hover:underline">
            Cart ({cartCount})
          </Link>
        </div>
      </div>
    </nav>
  );
}
