import { Suspense } from "react";
import { Show, SignInButton, SignOutButton, SignUpButton } from "@clerk/nextjs";
import Link from "next/link";
import Button from "./button";
import { ChevronRight } from "lucide-react";

export default function Nav() {
  return (
    <nav className="hidden lg:flex items-center gap-2.5">
      <Link href="/">
        <Button variant="link">Home</Button>
      </Link>
      <Link href="/recipes">
        <Button variant="link">Recipes</Button>
      </Link>
      <Link href="/categories">
        <Button variant="link">Categories</Button>
      </Link>
      <Suspense>
        <Show when={"signed-in"}>
          <Link href="/create-recipe">
            <Button variant="link">Create Recipe</Button>
          </Link>
          <Link href="/profile">
            <Button variant="link">Profile</Button>
          </Link>
          <SignOutButton>
            <Button variant="destructive">Sign Out</Button>
          </SignOutButton>
        </Show>
        <Show when={"signed-out"}>
          <SignInButton mode="modal">
            <Button variant="outline">Sign In</Button>
          </SignInButton>
          <SignUpButton mode="modal">
            <Button>
              <span>Get Started</span> <ChevronRight size={12} />
            </Button>
          </SignUpButton>
        </Show>
      </Suspense>
    </nav>
  );
}
