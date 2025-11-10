"use client";

import { useSessionMessage } from "../queries";

export function TestInfoBlock() {
  const message = useSessionMessage();

  return (
    <div className="text-center mt-4 bg-gray-100 p-2 rounded">
      <p>{message}</p>
      <small className="italic">This loads client side.</small>
    </div>
  );
}
