import { Product } from "@/types";
import Link from "next/link";

export default async function ProductsPage() {
  const res = await fetch("https://dummyjson.com/products")
    .then((res) => res.json())
    .catch((err) => console.log(err));
  return (
    <div>
      <h1 className="text-2xl font-bold">All Products</h1>
      <ul className="grid grid-cols-1 gap-4 mt-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {res?.products.map((product: Product) => (
          <li key={product.id} className="p-4 border rounded-lg">
            <Link href={`/products/${product.id}`} className="block">
              <h3 className="text-lg font-bold">{product.title}</h3>
              <p className="mt-1 text-gray-700 line-clamp-2">
                {product.description}
              </p>
              <p className="mt-2 text-lg text-gray-500">${product.price}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
