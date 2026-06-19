"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RoleGuard({
  children,
  allowedRoles,
}) {

  const router = useRouter();

  useEffect(() => {

    const user =
      JSON.parse(
        localStorage.getItem("user") || "{}"
      );

    const role =
      user.role?.toLowerCase();

    if (
      !allowedRoles.includes(role)
    ) {

      router.push("/dashboard");

    }

  }, []);

  return children;
}