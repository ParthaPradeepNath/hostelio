"use client";

import { useEffect } from "react";

import Link from "next/link";

import { RotateCcw } from "@keyline-icons/react/duotone";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Card className="w-full max-w-md text-center">
        <h2 className="type-section text-ink">Couldn&apos;t load this page</h2>
        <p className="text-ink-secondary mt-2 text-[13px] leading-relaxed">
          Try again. If the problem continues, return to the dashboard.
        </p>
        <div className="mt-5 flex justify-center gap-2">
          <Button onClick={reset}>
            <RotateCcw aria-hidden />
            Try again
          </Button>
          <Button variant="secondary" asChild>
            <Link href="/dashboard">Dashboard</Link>
          </Button>
        </div>
      </Card>
    </div>
  );
}
