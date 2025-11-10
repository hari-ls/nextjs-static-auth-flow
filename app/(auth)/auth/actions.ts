"use server";

import { DEMO_USER_ID } from "./_lib/const";
import {
  clearTestSession,
  getTestSession,
  setTestSession,
} from "./_lib/test-session";

export async function testLoginAction() {
  const currentValue = await getTestSession();

  if (!currentValue) {
    const now = new Date();
    console.info("Login Action Triggered at:", now.toISOString());
    const value = DEMO_USER_ID + "-logged.in--" + now.toISOString();

    await setTestSession(value);
  } else {
    console.info("User already logged in with session:", currentValue);
  }
}

export async function testLogoutAction() {
  await clearTestSession();
}

// export async function testRefreshAction() {
//   const currentValue = await getTestSession();
//   console.log("Current Cookie Value:", currentValue);

//   const now = new Date();
//   console.log("Refresh Action Triggered at:", now.toISOString());
//   const value = DEMO_USER_ID + "-refreshed.at--" + now.toISOString();

//   await setTestSession(value);
// }
