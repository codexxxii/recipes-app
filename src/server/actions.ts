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
import { and, desc, eq, exists, ilike, or } from "drizzle-orm";
import { revalidatePath } from "next/cache";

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

export async function getUserRecipes() {
  const { userId } = await auth();

  try {
    return await db.query.recipes.findMany({
      where: eq(recipes.user_id, userId!),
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

export async function getRecipesBySearch(query: string) {
  try {
    const search = query.trim();

    if (!search) return [];

    const data = await db
      .select({
        id: recipes.id,
        name: recipes.name,
        image_url: recipes.image_url,
      })
      .from(recipes)
      .where(
        or(
          ilike(recipes.name, `%${search}%`),
          exists(
            db
              .select({ id: ingredients.recipe_id })
              .from(ingredients)
              .where(
                and(
                  eq(ingredients.recipe_id, recipes.id),
                  ilike(ingredients.ingredient, `%${search}%`),
                ),
              ),
          ),
        ),
      )
      .orderBy(desc(recipes.created_at));

    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function deleteRecipe(recipeId: string) {
  const { userId } = await auth();

  try {
    const recipeBelongsToUser = await db.query.recipes.findFirst({
      where: and(eq(recipes.user_id, userId!), eq(recipes.id, recipeId)),
      columns: {
        id: true,
      },
    });

    if (!recipeBelongsToUser) {
      throw new Error("UNAUTHORIZED");
    }

    await db.delete(recipes).where(eq(recipes.id, recipeBelongsToUser.id));

    revalidatePath("/profile");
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
