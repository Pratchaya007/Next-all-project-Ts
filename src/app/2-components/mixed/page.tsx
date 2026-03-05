import CountterMixed from "./counter"

interface User {
  id: number
  firstName: string
  lastName: string
  email: string
}

export default async function PageMixed() {
  const res = await fetch("https://dummyjson.com/users/1?select=firstName,lastName,email")
  const user = await res.json() as User
  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Hello Mixd!</h1>
      <p className="mb-4"><b>User:</b>{user.firstName} {user.lastName} ({user.email})</p>
      <CountterMixed/>
    </div>
  )
}