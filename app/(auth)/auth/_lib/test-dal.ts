"use server";

import { format } from "date-fns";
import { cache } from "react";

import { DEMO_USER_ID } from "./const";
import { getTestSession, setTestSession } from "./test-session";

export const getTestUserIdentity = cache(async () => {
  const sessionData = await getTestSession();
  if (!sessionData) return null;

  const [userId] = sessionData.value.split("-");
  const [_, lastActivityPart] = sessionData.value.split("--");
  const lastActivityTime = new Date(lastActivityPart);
  return {
    id: userId === "" ? null : userId,
    last_activity: lastActivityPart
      ? format(lastActivityTime, "dd-MM-yyyy HH:mm:ss")
      : null,
  };
});

export const testActionWithAuth = async () => {
  const identity = await getTestUserIdentity();
  if (!identity) {
    return { success: false, message: "Unauthorized" };
  }

  const [_, lastActivityPart] = (await getTestSession())!.value.split("--");
  const lastActivityTime = new Date(lastActivityPart);
  const now = new Date();
  // Check if last activity was within the last 1 min.
  const isExpired = now.getTime() - lastActivityTime.getTime() > 1 * 60 * 1000;
  console.log("Session expired:", isExpired);

  if (isExpired) {
    // Refresh the session
    const newValue =
      DEMO_USER_ID + "-refreshed.at--" + new Date().toISOString();
    try {
      await setTestSession(newValue);
      return { success: true, message: "Session refreshed successfully." };
    } catch (error) {
      console.error("Error refreshing session:", error);
      return { success: false, message: "Failed to refresh session." };
    }
  }

  return {
    success: true,
    message: "Session active - action completed successfully.",
  };
};
