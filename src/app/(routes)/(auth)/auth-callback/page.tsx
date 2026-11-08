import { authCallback } from "@/server/actions";
import { Suspense } from "react";

export default async function AuthCallbackPage() {
  await authCallback();

  return (
    <Suspense
      fallback={
        <div className="w-full h-screen flex flex-col justify-center items-center gap-2.5">
          <div className="w-5 h-5 rounded-full border border-gray-400 animate-spin border-r-transparent" />
          <div className="flex flex-col justify-center items-center">
            <p className="font-semibold text-base">Signing you in</p>
            <p className="text-xs text-gray-400">
              You will be redirected automatically
            </p>
          </div>
        </div>
      }
    >
      <AuthCallback />
    </Suspense>
  );
}

async function AuthCallback() {
  await authCallback();
  return <div />;
}
