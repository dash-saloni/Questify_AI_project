"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("kaagaz_user");
    if (user) {
      const userData = JSON.parse(user);
      router.push(userData.role === "admin" ? "/admin" : "/dashboard");
    } else {
      router.push("/home");
    }
  }, [router]);

  return null;
}
