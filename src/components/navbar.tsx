"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth-provider";
import { buttonVariants } from "@/components/ui/button";
import { Button } from "@/components/ui/button";
import { Compass, Bookmark, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { user, loading } = useAuth();
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-800/50 bg-black/80 backdrop-blur-xl">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Compass className="w-6 h-6 text-violet-400 group-hover:rotate-45 transition-transform duration-300" />
          <span className="text-xl font-black tracking-tight text-white">
            kultur
          </span>
        </Link>

        <div className="flex items-center gap-2">
          {loading ? null : user ? (
            <>
              <Link
                href="/saved"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "flex items-center gap-2"
                )}
              >
                <Bookmark className="w-4 h-4" />
                <span className="hidden sm:inline">Saved</span>
              </Link>
              <Button variant="ghost" size="sm" onClick={handleSignOut}>
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline ml-1">Out</span>
              </Button>
            </>
          ) : (
            <Link
              href="/auth"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
