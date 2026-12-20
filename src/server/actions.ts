"use server";

import { RecipeSchema } from "@/lib/types";
import { auth } from "@clerk/nextjs/server";
import {
  createRecipeSchema,
  createIngredientSchema,
  recipes,
  ingredients,
} from "./db/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

// Recipes
export async function getRecipes() {
  try {
    return await db.query.recipes.findMany({
      orderBy: (recipes, { desc }) => [desc(recipes.created_at)],
      columns: {
        id: true,
        name: true,
        image_url: true,
      },
    });
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function getRecipe(recipeId: string) {
  try {
    return await db.query.recipes.findFirst({
      where: eq(recipes.id, recipeId),
      with: {
        ingredients: true,
      },
    });
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function getRecipesByCategory(category: string) {
  try {
    return await db.query.recipes.findMany({
      orderBy: (recipes, { desc }) => [desc(recipes.created_at)],
      where: eq(recipes.category, category),
      columns: {
        id: true,
        name: true,
        image_url: true,
      },
    });
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function createRecipe(recipe: RecipeSchema) {
  const { userId } = await auth();

  try {
    const {
      name,
      description,
      prep_time,
      cook_time,
      servings,
      category,
      image_url,
      ingredients: ings,
      instructions: ins,
    } = recipe;

    const validSchema = createRecipeSchema.parse({
      user_id: userId,
      name,
      description,
      prep_time,
      cook_time,
      servings,
      category,
      image_url,
      instructions: ins.map((i) => i.instruction),
    });

    const [newRecipe] = await db
      .insert(recipes)
      .values(validSchema)
      .returning({ id: recipes.id });

    ings.map(async (i) => {
      const validSchema = createIngredientSchema.parse({
        recipe_id: newRecipe.id,
        amount: i.amount,
        ingredient: i.ingredient,
      });

      await db.insert(ingredients).values(validSchema);
    });
  } catch (error) {
    console.log(error);
    throw error;
  }
}
