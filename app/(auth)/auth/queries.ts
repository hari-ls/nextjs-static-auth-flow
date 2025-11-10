"use client";

import { useEffect, useState } from "react";

import { testActionWithAuth } from "./_lib/test-dal";

export function useSessionMessage() {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      const result = await testActionWithAuth();
      setMessage(result?.message || "Action completed successfully");
    }
    fetchData();
  }, []);

  return message;
}
