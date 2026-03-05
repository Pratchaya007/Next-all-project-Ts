import { Metadata } from "next";
import Link from "next/link";
import { getProducts } from "../lib/products";

export  const metadata: Metadata ={
  title: "Products",
  description: "Explore the products available in our store"
}

export default async function Pageproducts() {
  const products = await getProducts()

  return (
    <div>
      <h1 className="text-2xl font-bold">All Product</h1>
      <Link href='/1-routing'className="hover:underline text-red-500">Back to main routing</Link>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <Link href={`/1-routing/products/${product.id}`} className="hover:underline text-violet-400">(ID: {product.id} {product.title})</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}