import Link from "next/link";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

const featuredProducts: Product[] = [
  {
    id: 1,
    name: "Sample Product 1",
    price: 499,
    image: "https://via.placeholder.com/300",
  },
  {
    id: 2,
    name: "Sample Product 2",
    price: 799,
    image: "https://via.placeholder.com/300",
  },
  {
    id: 3,
    name: "Sample Product 3",
    price: 1299,
    image: "https://via.placeholder.com/300",
  },
  {
    id: 4,
    name: "Sample Product 4",
    price: 999,
    image: "https://via.placeholder.com/300",
  },
];

export default function HomePage() {
  const categories = ["Category A", "Category B", "Category C", "Category D"];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Welcome to PS Store</h1>

      {/* Categories row */}
      <section className="mb-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          {categories.map((cat) => (
            <button
              key={cat}
              className="rounded-lg border px-4 py-6 text-center text-lg hover:shadow-sm transition"
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Featured Products</h2>
          <Link
            href="/products"
            className="text-sm text-blue-600 hover:underline"
          >
            View all products
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
          {featuredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="block rounded-lg border p-4 shadow-sm hover:shadow-md transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="mb-3 h-40 w-full rounded-md object-cover"
              />
              <h3 className="font-semibold">{product.name}</h3>
              <p className="mb-2 text-gray-700">₹{product.price}</p>
              <span className="text-sm text-blue-600 hover:underline">
                View details
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
