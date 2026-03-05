"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
}

export default function PageClient() {
  const [count, setCount] = useState(0);
  function increment() {
    setCount(count + 1);
  }

  const url = "https://dummyjson.com/users/1?select=firstName,lastName,email";
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => setUser(data))
      .then((error) => console.error("Error fetching user data:", error));
  }, []);

  return (
    <>
      <div>
        <h1 className="text-xl font-bold mb-4">Client Component</h1>
        <p className="mb-4">
          <b>User: </b>{" "}
          {user
            ? `${user.firstName} ${user.lastName} (${user.email})`
            : "Loading...."}
        </p>
        <hr className="my-4" />
        <p>Curent Count: {count}</p>
        <button
          onClick={increment}
          className="bg-blue-400 rounded-lg p-1 text-white"
        >
          Increment Count
        </button>
      </div>
      <hr className="my-5"/>
      <Link href='/2-components' className="text-red-400 hover:underline">Back HomePage Components</Link>
    </>
  );
}
