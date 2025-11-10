"use server";

import { cookies } from "next/headers";

export async function setTestSession(value: string) {
  const cookieStore = await cookies();
  cookieStore.set("test-auth-cookie", value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
  console.log("Test session set to:", value);
}

export async function getTestSession() {
  const cookieStore = await cookies();
  const value = cookieStore.get("test-auth-cookie");
  console.log("Retrieved test session:", value);
  return value;
}

export async function clearTestSession() {
  const cookieStore = await cookies();
  cookieStore.delete("test-auth-cookie");
  console.log("Test session cleared");
}
