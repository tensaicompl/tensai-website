"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="shell section min-h-[60svh]">
      <h1 className="title">This page did not load</h1>
      <p className="lead mt-4 max-w-[44ch]">
        Something failed on our side. Trying again usually fixes it.
      </p>
      <button type="button" onClick={() => unstable_retry()} className="btn btn-solid mt-8">
        Try again
      </button>
    </main>
  );
}
