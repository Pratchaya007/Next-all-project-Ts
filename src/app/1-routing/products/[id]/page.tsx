import { notFound } from "next/navigation";
import { getProduct } from "../../lib/products";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

// คล้ายกับ export const metadata = {} แต่ไว้ใช้สำหรับ async function สำหรับ Dynamic Route โดยเฉพาะ
export async function generateMetadata(props:{params: Promise<{id: string }> }): Promise<Metadata>{
  const params = await props.params
  const id = parseInt(params.id)
  if (isNaN(id)){
    return {
      title: 'Invalid Product ID',
      description: "The product ID provided is not valid."
    }
  }

  const product = await getProduct(id)
  if(!product){
    return {
      title: 'Product Not Found',
      description: "The requested product does not exist."
    }
  }

  return {
    title: product.title,
    description: product.description
  }
}



export default async function PageId(
  props: PageProps<"/1-routing/products/[id]">,
) {
  const { id } = await props.params;

  const productId = Number(id);

  if (isNaN(productId)) {
    throw new Error("Invalid product ID");
  }

  const product = await getProduct(productId);
  if (!product) {
    return notFound(); // เรียกเพื่อเปลี่ยนไปยังหน้า not-found.tsx
  }
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <h1 className="text-4xl font-bold">Product Details</h1>
      <Link href="/1-routing/products" className="hover:underline text-red-500">Back to Products</Link>
      <div className="flex items-center gap-4 space-x-4 max-w-2xl p-4 rounded-xl shadow-xl bg-white">
        <div className="shrink-0">
          <Image
            className="w-48 h-48 rounded-full border-2 border-gray-200 p-6"
            src={product.thumbnail}
            alt={product.title}
            width={120}
            height={120}
          />
          {/* ❗️ ต้องมีการแก้ไขในการที่เราจะโหลดรูปมาในเว็บ "cdn.dummyjson.com" */}
        </div>
        <div className="space-y-3">
          <h2 className="text-lg font-bold">{product.title}</h2>
          <p className="text-gray-600">{product.description}</p>
          <div>
            <p className="font-semibold">Category: {product.category}</p>
            <p className="font-semibold">Price: ${product.price}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
