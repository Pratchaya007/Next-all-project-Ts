import { getProducts } from "../../lib/products";

export async function GET() {
  const products = await getProducts()
  return Response.json({data: products})
}

export async function POST(request: Request) {
  try{  
    const product = await request.json()
    return Response.json({ message: 'Prouduct created' , data: product})
  }catch (err){
    console.log(err)
    return Response.json({message: 'Failed to create prouduct' , err: (err as Error).message })
  }
}