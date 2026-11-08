import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { relations } from "drizzle-orm";

// Users
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom().notNull(),
  created_at: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  clerk_id: text("clerk_id").unique().notNull(),
});

export const userRelations = relations(users, ({ many }) => ({
  recipes: many(recipes),
}));

// Recipes
export const recipes = pgTable("recipes", {
  id: uuid("id").primaryKey().defaultRandom().notNull(),
  created_at: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  user_id: text("user_id")
    .references(() => users.clerk_id, { onDelete: "cascade" })
    .notNull(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  image_url: text("image_url").notNull(),
  prep_time: text("prep_time").notNull(),
  cook_time: text("cook_time").notNull(),
  servings: text("servings").notNull(),
  category: text("category").notNull(),
  instructions: text("instructions").array().notNull(),
});

export const createRecipeSchema = createInsertSchema(recipes);

export const recipeRelations = relations(recipes, ({ one }) => ({
  user: one(users, { fields: [recipes.user_id], references: [users.clerk_id] }),
}));

// Ingredients
export const ingredients = pgTable("ingredients", {
  id: uuid("id").primaryKey().defaultRandom().notNull(),
  created_at: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  recipe_id: uuid("recipe_id")
    .references(() => recipes.id, { onDelete: "cascade" })
    .notNull(),
  amount: text("amount").notNull(),
  ingredient: text("ingredient").notNull(),
});

export const createIngredientSchema = createInsertSchema(ingredients);

export const ingredientRelations = relations(ingredients, ({ one }) => ({
  recipe: one(recipes, {
    fields: [ingredients.recipe_id],
    references: [recipes.id],
  }),
}));
