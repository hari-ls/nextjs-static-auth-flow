"use client";

import { Button } from "@/components/ui/button";

import { testLoginAction, testLogoutAction } from "../actions";

export function TestLoginButton() {
  const handleClick = async () => {
    await testLoginAction();
  };

  return <Button onClick={handleClick}>Test Login</Button>;
}

export function TestLogoutButton() {
  const handleClick = async () => {
    await testLogoutAction();
  };

  return (
    <Button variant={"outline"} onClick={handleClick}>
      Test Logout
    </Button>
  );
}

// export function TestRefreshButton() {
//   const handleClick = async () => {
//     await testRefreshAction();
//   };

//   return <Button variant={"secondary"} onClick={handleClick}>Refresh (TEST)</Button>;
// }
