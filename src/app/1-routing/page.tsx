import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Routing",
  description: "Explore the routing features of Next.js"
}

export default function Pagerouting() {
  return (
    <div className="px-3">
      <h1 className="font-bold text-2xl">Routing</h1>
      <p>Welcome to the Routing page!</p>
      <ul>
        <li>
          <Link href='/1-routing/products' className=" underline text-blue-300 hover:scale-110">go to products page</Link>
        </li>
        <li>
          <Link href='/1-routing/api/products' className=" underline text-blue-300 hover:scale-110">go to API Products</Link>
        </li>
        <li>
          <Link href='/' className=" underline text-red-500 hover:scale-110">Home Page</Link>
        </li>
      </ul>
    </div>
  )
}