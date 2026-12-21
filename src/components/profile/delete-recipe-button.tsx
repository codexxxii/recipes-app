"use client";

import { Trash } from "lucide-react";
import Button from "../ui/button";
import { Dispatch, SetStateAction, useState, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { deleteRecipe } from "@/server/actions";
import { toast } from "sonner";
import { delay } from "@/lib/utils";

export default function DeleteRecipeButton({ recipeId }: { recipeId: string }) {
  const [active, setActive] = useState(false);

  return (
    <>
      <Button
        size="icon"
        variant="destructive"
        className="w-1/2"
        onClick={() => setActive(true)}
      >
        <Trash size={12} />
      </Button>
      <AnimatePresence mode="wait" initial={false}>
        {active && (
          <DeleteRecipeModal setActive={setActive} recipeId={recipeId} />
        )}
      </AnimatePresence>
    </>
  );
}

function DeleteRecipeModal({
  setActive,
  recipeId,
}: {
  setActive: Dispatch<SetStateAction<boolean>>;
  recipeId: string;
}) {
  const [isPending, startTransition] = useTransition();

  const onDelete = async () => {
    startTransition(async () => {
      try {
        await deleteRecipe(recipeId);

        toast.success("Recipe deleted successfully.");

        await delay(1000);

        setActive(false);
      } catch {
        toast.error("Failed to delete recipe.");
      }
    });
  };

  return (
    <motion.div
      className="fixed inset-0 grid place-items-center bg-white/50 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div onClick={() => setActive(false)} className="absolute inset-0" />
      <div className="w-full max-w-xl border border-zinc-200 p-5 space-y-5 relative z-50">
        <div>
          <p className="text-xl font-semibold tracking-tighter">
            Delete recipe
          </p>
          <p className="text-sm text-zinc-500">
            Are you sure you want to delete this recipe? This action can not be
            undone.
          </p>
        </div>
        <div className="w-full flex gap-5">
          <Button onClick={() => setActive(false)} className="w-1/2">
            Cancel
          </Button>
          <Button
            className="w-1/2"
            variant="destructive"
            disabled={isPending}
            onClick={onDelete}
          >
            {isPending ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
