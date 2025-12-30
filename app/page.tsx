import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        <h1 className="mb-8 text-4xl font-bold">My AI Frontend</h1>
      </div>

      <div className="mb-32 grid gap-4 text-center lg:mb-0 lg:w-full lg:max-w-5xl lg:grid-cols-2 lg:text-left">
        <Link href="/login">
          <Button size="lg" className="w-full">
            Login
          </Button>
        </Link>
        <Link href="/signup">
          <Button variant="outline" size="lg" className="w-full">
            Sign Up
          </Button>
        </Link>
      </div>
    </main>
  );
}
