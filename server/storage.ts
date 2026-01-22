import { db } from "./db";
import {
  projects,
  elements,
  type Project,
  type InsertProject,
  type Element,
  type InsertElement,
} from "@shared/schema";
import { eq, or, ilike, sql } from "drizzle-orm";

export interface IStorage {
  // Projects
  getProjects(search?: string): Promise<Project[]>;
  getProject(id: number): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  
  // Elements
  getElements(type?: string, search?: string): Promise<Element[]>;
  getElement(id: number): Promise<Element | undefined>;
  createElement(element: InsertElement): Promise<Element>;
}

export class DatabaseStorage implements IStorage {
  // Projects
  async getProjects(search?: string): Promise<Project[]> {
    if (search) {
      return await db.select().from(projects).where(
        or(
          sql`${projects.title}->>'en' ILIKE ${'%' + search + '%'}`,
          sql`${projects.title}->>'ru' ILIKE ${'%' + search + '%'}`,
          sql`${projects.description}->>'en' ILIKE ${'%' + search + '%'}`,
          sql`${projects.description}->>'ru' ILIKE ${'%' + search + '%'}`
        )
      );
    }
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
  async getElements(type?: string, search?: string): Promise<Element[]> {
    let conditions = [];
    if (type) conditions.push(eq(elements.type, type));
    if (search) {
      conditions.push(
        or(
          sql`${elements.title}->>'en' ILIKE ${'%' + search + '%'}`,
          sql`${elements.title}->>'ru' ILIKE ${'%' + search + '%'}`,
          sql`${elements.description}->>'en' ILIKE ${'%' + search + '%'}`,
          sql`${elements.description}->>'ru' ILIKE ${'%' + search + '%'}`
        )
      );
    }
    
    if (conditions.length > 0) {
      // @ts-ignore
      return await db.select().from(elements).where(sql.join(conditions, sql` AND `));
    }
    return await db.select().from(elements);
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
