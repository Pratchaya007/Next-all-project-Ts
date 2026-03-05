import Link from "next/link";

export default function Pagecomponents() {
  return (
    <div>
      <h1 className="text-4xl font-bold">Component Examples</h1>
      <ul className="flex flex-col text-blue-300 underline">
        <Link href='/2-components/client'>Client Components</Link>
        <Link href='/2-components/server'>Server Components</Link>
        <Link href='/2-components/mixed'>Mixed Components</Link>
      </ul>
      <Link href='/' className="text-red-400 hover:underline">Home Page</Link>
    </div>
  )
}