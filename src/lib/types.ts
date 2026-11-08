import { createRecipeSchema } from "@/server/db/schema";
import { z } from "zod";

// Recipes
export const recipeSchema = createRecipeSchema
  .omit({
    id: true,
    created_at: true,
    user_id: true,
    instructions: true,
  })
  .extend({
    name: z.string().trim().min(1),
    description: z.string().trim().min(1).max(300),
    prep_time: z.string().trim().min(1),
    cook_time: z.string().trim().min(1),
    servings: z.string().trim().min(1),
    category: z.string().trim().min(1),
    image_url: z.string().trim().min(1),
    instructions: z.array(z.object({ instruction: z.string().trim().min(1) })),
    ingredients: z.array(
      z.object({
        amount: z.string().trim().min(1),
        ingredient: z.string().trim().min(1),
      }),
    ),
  });

export type RecipeSchema = z.infer<typeof recipeSchema>;
