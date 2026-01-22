import { pgTable, text, serial, timestamp, varchar, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: jsonb("title").notNull().$type<{ ru: string; en: string }>(),
  description: jsonb("description").notNull().$type<{ ru: string; en: string }>(),
  imageUrl: text("image_url").notNull(),
  projectUrl: text("project_url"),
  tags: text("tags").array(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const elements = pgTable("elements", {
  id: serial("id").primaryKey(),
  title: jsonb("title").notNull().$type<{ ru: string; en: string }>(),
  description: jsonb("description").notNull().$type<{ ru: string; en: string }>(),
  type: varchar("type", { length: 50 }).notNull(), // 'preloader', 'cursor', 'animation', 'palette'
  codeSnippet: text("code_snippet"),
  previewUrl: text("preview_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertProjectSchema = createInsertSchema(projects, {
  title: z.object({ ru: z.string(), en: z.string() }),
  description: z.object({ ru: z.string(), en: z.string() }),
}).omit({ id: true, createdAt: true });

export const insertElementSchema = createInsertSchema(elements, {
  title: z.object({ ru: z.string(), en: z.string() }),
  description: z.object({ ru: z.string(), en: z.string() }),
}).omit({ id: true, createdAt: true });

export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;

export type Element = typeof elements.$inferSelect;
export type InsertElement = z.infer<typeof insertElementSchema>;

export type CreateProjectRequest = InsertProject;
export type UpdateProjectRequest = Partial<InsertProject>;

export type CreateElementRequest = InsertElement;
export type UpdateElementRequest = Partial<InsertElement>;
