import Link from "next/link";
import MaxWidthWrapper from "./max-width-wrapper";
import { Suspense } from "react";
import { Show, SignInButton, SignUpButton, SignOutButton } from "@clerk/nextjs";
import { links } from "@/constants";
import { ArrowRight } from "lucide-react";
import CreateRecipeButton from "./create-recipe-button";

export default function Nav() {
  return (
    <div className="w-full h-15 border-b border-gray-200">
      <MaxWidthWrapper className="h-full flex justify-between items-center border-x border-gray-200 px-5">
        <Link href="/" className="text-3xl font-black tracking-tighter">
          Foodbase
        </Link>
        <nav className="flex items-center gap-2.5">
          {links.map((link) => (
            <Link href={{ pathname: link.href }} key={link.id}>
              <button className="border-transparent hover:underline">
                {link.label}
              </button>
            </Link>
          ))}
          <Suspense
            fallback={
              <div className="w-2.5 h-2.5 rounded-full animate-spin border border-gray-400 border-r-transparent!" />
            }
          >
            <Show when={"signed-in"}>
              <Link href={{ pathname: "/favorites" }}>
                <button className="border-transparent hover:underline">
                  Favorites
                </button>
              </Link>
              <CreateRecipeButton />
              <SignOutButton>
                <button className="border-red-700 text-red-700 bg-red-50">
                  Sign Out
                </button>
              </SignOutButton>
            </Show>
            <Show when={"signed-out"}>
              <SignInButton mode="modal" forceRedirectUrl={"/auth-callback"}>
                <button>Sign In</button>
              </SignInButton>
              <SignUpButton mode="modal" forceRedirectUrl={"/auth-callback"}>
                <button className="border-black bg-black text-white flex items-center gap-2">
                  <span>Get Started</span>
                  <ArrowRight size={12} />
                </button>
              </SignUpButton>
            </Show>
          </Suspense>
        </nav>
      </MaxWidthWrapper>
    </div>
  );
}
