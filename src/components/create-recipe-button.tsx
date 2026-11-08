"use client";

import {
  useForm,
  Controller,
  FormProvider,
  useFieldArray,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Dropzone, { type FileRejection } from "react-dropzone";
import { RecipeSchema, recipeSchema } from "@/lib/types";
import { Dispatch, SetStateAction, useState } from "react";

export default function CreateRecipeButton() {
  const [active, setActive] = useState(false);

  return (
    <>
      <button onClick={() => setActive(true)} className="border-transparent">
        Create Recipe
      </button>
      {active && <RecipeForm setActive={setActive} />}
    </>
  );
}

function RecipeForm({
  setActive,
}: {
  setActive: Dispatch<SetStateAction<boolean>>;
}) {
  const form = useForm<RecipeSchema>({
    resolver: zodResolver(recipeSchema),
    defaultValues: {
      name: "",
      description: "",
      prep_time: "",
      cook_time: "",
      category: "",
      servings: "",
      image_url: "",
      instructions: [{ instruction: "" }],
      ingredients: [{ amount: "", ingredient: "" }],
    },
  });

  const onSubmit = async (values: RecipeSchema) => {
    console.log(values);
  };

  return (
    <div className="fixed inset-0 grid place-items-center">
      <div className="absolute inset-0" onClick={() => setActive(false)} />
      <FormProvider {...form}>
        <form
          className="w-full max-w-7xl h-screen bg-white border border-gray-200 relative z-1000"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <Controller
            name="name"
            control={form.control}
            render={({ field }) => (
              <input
                {...field}
                className="w-full h-24 text-4xl font-semibold tracking-tighter outline-none border-b border-gray-200 px-5"
                placeholder="Name"
              />
            )}
          />
        </form>
      </FormProvider>
    </div>
  );
}
