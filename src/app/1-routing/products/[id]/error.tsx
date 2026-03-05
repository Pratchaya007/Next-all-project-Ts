'use client'

import Link from "next/link";

export default function Error({error}: {error: Error & { digest? : string}}) {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-center flex flex-col gap-2">
        <h1 className="text-6xl font-bold text-red-400 animate-pulse">Error</h1>
        <p>{error.message || 'An unexpected error occurred.'}</p>
        <Link href='/1-routing/products' className="hover: underline  text-blue-500">Back to Products</Link>
      </div>
    </div>
  )
}