"use client";

import {
  useForm,
  Controller,
  FormProvider,
  useFieldArray,
  useWatch,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { type RecipeSchema, recipeSchema } from "@/lib/types";
import Dropzone, { type FileRejection } from "react-dropzone";
import { recipeCategories } from "@/lib/constants";
import { useUploadThing } from "@/lib/uploadthing";
import Button from "@/components/ui/button";
import { ImageIcon, PlusIcon, XIcon } from "lucide-react";
import Image from "next/image";
import { useTransition } from "react";
import { toast } from "sonner";
import { delay } from "@/lib/utils";
import { createRecipe } from "@/server/actions";

export default function RecipeForm() {
  const form = useForm<RecipeSchema>({
    resolver: zodResolver(recipeSchema),
    defaultValues: {
      name: "",
      description: "",
      image_url: "",
      prep_time: "0",
      cook_time: "0",
      servings: "1",
      category: "",
      instructions: [{ instruction: "" }],
      ingredients: [{ amount: "", ingredient: "" }],
    },
  });

  const [isPending, startTransition] = useTransition();

  const onSubmit = (values: RecipeSchema) => {
    startTransition(async () => {
      try {
        await createRecipe(values);

        toast.success("Recipe saved successfully.");

        await delay(1000);

        form.reset();
      } catch {
        toast.error("Failed to save recipe.");
      }
    });
  };

  const {
    fields: ins,
    append: addIns,
    remove: remIns,
  } = useFieldArray({
    name: "instructions",
    control: form.control,
  });

  const {
    fields: ings,
    append: addIng,
    remove: remIng,
  } = useFieldArray({
    name: "ingredients",
    control: form.control,
  });

  const { startUpload, isUploading } = useUploadThing("imageUploader", {
    onClientUploadComplete: ([data]) => {
      form.setValue("image_url", data.ufsUrl);
    },
  });

  const imageUrl = useWatch({
    name: "image_url",
    control: form.control,
  });

  const onDropAccepted = async (acceptedFiles: File[]) => {
    await startUpload(acceptedFiles);
  };

  const onDropRejected = (rejectedFiles: FileRejection[]) => {
    console.log(rejectedFiles);
  };

  const accept = {
    "image/png": [".png"],
    "image/jpg": [".jpg"],
    "image/jpeg": [".jpeg"],
    "image/webp": [".webp"],
    "image/heic": [".heic"],
  };

  console.log(form.formState.dirtyFields);
  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Controller
          name="name"
          control={form.control}
          render={({ field }) => (
            <input
              type="text"
              placeholder="Name"
              className="w-full h-24 border-b border-b-zinc-200 px-5 outline-none text-5xl font-semibold tracking-tighter"
              {...field}
            />
          )}
        />
        <div className="w-full h-200 lg:h-100 border-b border-b-zinc-200 lg:flex">
          <div className="w-full lg:w-1/2 h-100 lg:h-full border-b border-b-zinc-200 lg:border-b-0 lg:border-r lg:border-r-zinc-200">
            {!imageUrl && !isUploading && (
              <Dropzone
                onDropAccepted={onDropAccepted}
                onDropRejected={onDropRejected}
                accept={accept}
              >
                {({ getRootProps, getInputProps }) => (
                  <div
                    {...getRootProps()}
                    className="w-full h-full grid place-items-center"
                  >
                    <ImageIcon size={22} className="text-zinc-300" />
                    <input
                      {...getInputProps()}
                      className="absolute opacity-0"
                    />
                  </div>
                )}
              </Dropzone>
            )}
            {isUploading && (
              <div className="w-full h-full grid place-items-center">
                <div className="size-5.5 rounded-full border border-zinc-300 border-r-transparent! animate-spin" />
              </div>
            )}
            {imageUrl && (
              <div className="w-full h-full relative">
                <Image src={imageUrl} alt="" fill className="object-cover" />
                <Button
                  className="absolute top-1 right-1"
                  variant="destructive"
                  size="icon"
                >
                  <XIcon size={12} />
                </Button>
              </div>
            )}
          </div>
          <div className="w-full lg:w-1/2 h-100 lg:h-full flex flex-col">
            <div className="w-full h-[calc(100%/6)] border-b border-b-zinc-200 px-5 flex justify-between items-center">
              <p>Prep time</p>
              <div className="w-2/5 flex gap-2.5 overflow-hidden items-end">
                <Controller
                  name="prep_time"
                  control={form.control}
                  render={({ field }) => (
                    <input
                      type="number"
                      {...field}
                      className="grow text-end outline-none"
                      min={0}
                    />
                  )}
                />
                <p className="text-zinc-500 text-sm">mins</p>
              </div>
            </div>
            <div className="w-full h-[calc(100%/6)] border-b border-b-zinc-200 px-5 flex justify-between items-center">
              <p>Cook time</p>
              <div className="w-2/5 flex gap-2.5 overflow-hidden items-end">
                <Controller
                  name="cook_time"
                  control={form.control}
                  render={({ field }) => (
                    <input
                      type="number"
                      {...field}
                      className="grow text-end outline-none"
                      min={0}
                    />
                  )}
                />
                <p className="text-zinc-500 text-sm">mins</p>
              </div>
            </div>
            <div className="w-full h-[calc(100%/6)] border-b border-b-zinc-200 px-5 flex justify-between items-center">
              <p>Servings</p>
              <div className="w-2/5 flex gap-2.5 overflow-hidden items-end">
                <Controller
                  name="servings"
                  control={form.control}
                  render={({ field }) => (
                    <input
                      type="number"
                      {...field}
                      className="grow text-end outline-none"
                      min={1}
                    />
                  )}
                />
              </div>
            </div>
            <div className="w-full h-[calc(100%/6)] border-b border-b-zinc-200 px-5 flex justify-between items-center">
              <p>Category</p>
              <div className="w-1/5 flex gap-2.5 overflow-hidden items-end">
                <Controller
                  name="category"
                  control={form.control}
                  render={({ field }) => (
                    <select
                      value={field.value}
                      onChange={field.onChange}
                      className="w-full outline-none"
                    >
                      <option>Select</option>
                      {recipeCategories.map((category) => (
                        <option value={category.value} key={category.id}>
                          {category.label}
                        </option>
                      ))}
                    </select>
                  )}
                />
              </div>
            </div>
            <Controller
              name="description"
              control={form.control}
              render={({ field }) => (
                <textarea
                  {...field}
                  className="w-full grow px-5 py-2.5 outline-none resize-none"
                  placeholder="Description"
                />
              )}
            />
          </div>
        </div>
        <div className="w-full lg:flex min-h-[calc(100vh-640px)]">
          <div className="w-full lg:w-1/2 lg:border-r lg:border-r-zinc-200 border-b border-b-zinc-200 lg:border-b-0">
            <div className="w-full h-14 border-b border-b-zinc-200 px-5 flex justify-between items-center sticky top-0 bg-white">
              <p className="text-3xl font-semibold tracking-tighter">
                Ingredients
              </p>
              <Button
                type="button"
                onClick={() => addIng({ amount: "", ingredient: "" })}
              >
                <PlusIcon size={12} />
                Ingredient
              </Button>
            </div>
            <div className="space-y-2.5">
              {ings.map((field, index) => (
                <div
                  key={field.id}
                  className="w-full h-14 flex items-center px-5 gap-2.5"
                >
                  <Controller
                    name={`ingredients.${index}.amount`}
                    control={form.control}
                    render={({ field }) => (
                      <input
                        {...field}
                        placeholder="Amount"
                        className="outline-none h-full"
                      />
                    )}
                  />
                  <Controller
                    name={`ingredients.${index}.ingredient`}
                    control={form.control}
                    render={({ field }) => (
                      <input
                        {...field}
                        placeholder="Ingredient"
                        className="grow outline-none h-full"
                      />
                    )}
                  />
                  <Button
                    type="button"
                    size="icon"
                    variant="destructive"
                    onClick={() => remIng(index)}
                  >
                    <XIcon size={12} />
                  </Button>
                </div>
              ))}
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <div className="w-full h-14 border-b border-b-zinc-200 px-5 flex justify-between items-center sticky top-0 bg-white">
              <p className="text-3xl font-semibold tracking-tighter">
                Instructions
              </p>
              <Button type="button" onClick={() => addIns({ instruction: "" })}>
                <PlusIcon size={12} />
                Instruction
              </Button>
            </div>
            <div className="space-y-2.5">
              {ins.map((field, index) => (
                <div
                  key={field.id}
                  className="w-full flex justify-start items-start gap-2.5 py-3 px-5"
                >
                  <Button size="icon" type="button">
                    {index + 1}
                  </Button>
                  <Controller
                    name={`instructions.${index}.instruction`}
                    control={form.control}
                    render={({ field }) => (
                      <textarea
                        {...field}
                        placeholder="Instruction"
                        className="grow outline-none resize-none h-40"
                      />
                    )}
                  />
                  <Button
                    type="button"
                    size="icon"
                    variant="destructive"
                    onClick={() => remIns(index)}
                  >
                    <XIcon size={12} />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="w-full h-18 flex justify-end items-center px-5 border-t border-t-zinc-200">
          <Button
            type="submit"
            disabled={
              !form.formState.isReady ||
              form.formState.isSubmitting ||
              isPending
            }
            className="disabled:cursor-not-allowed"
          >
            {form.formState.isSubmitting || isPending ? "Saving..." : "Save"}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
