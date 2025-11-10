/** @TODO remove once the testing is complete */
import { AuthCard } from "../_components/auth-card";
import { TestLoginButton, TestLogoutButton } from "./_components/test-buttons";
import { TestInfoBlock } from "./_components/test-info";
import { getTestUserIdentity } from "./_lib/test-dal";

export default async function TestPage() {
  const identity = await getTestUserIdentity();

  return (
    <AuthCard
      title="Static Auth Test Page"
      description="This is a test page for static authentication. Refresh should happen every minute."
    >
      <div className="p-2 border-4 rounded">
        <h1 className="text-center pb-2">
          <strong>User ID:</strong> {identity?.id ?? "Not Logged In"}
        </h1>
        <p className="text-center mb-4">
          <strong>Last session activity:</strong>{" "}
          {identity?.last_activity ?? "No Activity"}
        </p>
        <div className="flex flex-col gap-4">
          <TestLoginButton />
          <TestLogoutButton />
        </div>
        <div className="text-center">
          <small className="italic">This loads server side.</small>
        </div>
      </div>
      <TestInfoBlock />
    </AuthCard>
  );
}
