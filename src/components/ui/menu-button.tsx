"use client";

import { MenuIcon, XIcon } from "lucide-react";
import Button from "./button";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

export default function MenuButton() {
  const [active, setActive] = useState(false);

  return (
    <div className="lg:hidden">
      <Button
        size="icon"
        onClick={() => setActive((prev) => !prev)}
        className="relative z-50"
      >
        {active ? <XIcon size={12} /> : <MenuIcon size={12} />}
      </Button>
      <AnimatePresence mode="wait" initial={false}>
        {active && <Sidebar />}
      </AnimatePresence>
    </div>
  );
}

function Sidebar() {
  return (
    <motion.div className="w-full bg-white h-[calc(100vh-72px)] fixed top-18 right-0 p-5 flex flex-col justify-between">
      <div className="w-full flex flex-col gap-2.5">
        <Link href="/">Home</Link>
        <Link href="/recipes">Recipes</Link>
        <Link href="/categories">Categories</Link>
      </div>
      <div className="w-full flex flex-col gap-2.5"></div>
    </motion.div>
  );
}
