import { db } from "./db";
import {
  projects,
  elements,
  type Project,
  type InsertProject,
  type Element,
  type InsertElement,
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Projects
  getProjects(): Promise<Project[]>;
  getProject(id: number): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  
  // Elements
  getElements(type?: string): Promise<Element[]>;
  getElement(id: number): Promise<Element | undefined>;
  createElement(element: InsertElement): Promise<Element>;
}

export class DatabaseStorage implements IStorage {
  // Projects
  async getProjects(): Promise<Project[]> {
    return await db.select().from(projects);
  }

  async getProject(id: number): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project;
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const [project] = await db
      .insert(projects)
      .values(insertProject)
      .returning();
    return project;
  }

  // Elements
  async getElements(type?: string): Promise<Element[]> {
    let query = db.select().from(elements);
    if (type) {
      // @ts-ignore - type inference for where clause can be tricky with optional params
      return await db.select().from(elements).where(eq(elements.type, type));
    }
    return await query;
  }

  async getElement(id: number): Promise<Element | undefined> {
    const [element] = await db.select().from(elements).where(eq(elements.id, id));
    return element;
  }

  async createElement(insertElement: InsertElement): Promise<Element> {
    const [element] = await db
      .insert(elements)
      .values(insertElement)
      .returning();
    return element;
  }
}

export const storage = new DatabaseStorage();
