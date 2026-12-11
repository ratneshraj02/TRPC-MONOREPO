"use client";
import { trpc } from "@/trpc/client";

export default async function Home() {
 
  return (
    <main className="min-h-screen min-w-screen flex justify-center items-center">
      <div>
        <h1 className="text-3xl"></h1>
        <h2>Page</h2>
      </div>
    </main>
  );
}
