import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background">
      <main className="text-center space-y-8">
        <h1 className="text-4xl font-bold tracking-tight">
          Rilo Employee Management System
        </h1>
        <p className="text-muted-foreground max-w-[600px] mx-auto">
          A comprehensive solution for managing your workforce efficiently
        </p>
        <Link href="/login">
          <Button size="lg" className="font-semibold">
            Login to Dashboard
          </Button>
        </Link>
      </main>
    </div>
  );
}
