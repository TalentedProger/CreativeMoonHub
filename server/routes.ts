import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // --- Projects API ---

  app.get(api.projects.list.path, async (req, res) => {
    const search = req.query.search as string | undefined;
    const projects = await storage.getProjects(search);
    res.json(projects);
  });

  app.get(api.projects.get.path, async (req, res) => {
    const project = await storage.getProject(Number(req.params.id));
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json(project);
  });

  app.post(api.projects.create.path, async (req, res) => {
    try {
      const input = api.projects.create.input.parse(req.body);
      const project = await storage.createProject(input);
      res.status(201).json(project);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  // --- Elements API ---

  app.get(api.elements.list.path, async (req, res) => {
    const type = req.query.type as string | undefined;
    const search = req.query.search as string | undefined;
    const elements = await storage.getElements(type, search);
    res.json(elements);
  });

  app.get(api.elements.get.path, async (req, res) => {
    const element = await storage.getElement(Number(req.params.id));
    if (!element) {
      return res.status(404).json({ message: "Element not found" });
    }
    res.json(element);
  });

  app.post(api.elements.create.path, async (req, res) => {
    try {
      const input = api.elements.create.input.parse(req.body);
      const element = await storage.createElement(input);
      res.status(201).json(element);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingProjects = await storage.getProjects();
  if (existingProjects.length === 0) {
    await storage.createProject({
      title: { ru: "Neon Commerce", en: "Neon Commerce" },
      description: { 
        ru: "Футуристическая платформа электронной коммерции с 3D-предпросмотром товаров.", 
        en: "A futuristic e-commerce platform with 3D product previews." 
      },
      imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000",
      projectUrl: "https://example.com/neon",
      tags: ["React", "Three.js", "Stripe"],
    });
    await storage.createProject({
      title: { ru: "Cyber Dashboard", en: "Cyber Dashboard" },
      description: { 
        ru: "Аналитическая панель для управления IoT-устройствами.", 
        en: "Analytics dashboard for managing IoT devices." 
      },
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
      projectUrl: "https://example.com/dashboard",
      tags: ["Vue", "D3.js", "Firebase"],
    });
  }

  const existingElements = await storage.getElements();
  if (existingElements.length === 0) {
    await storage.createElement({
      title: { ru: "Жидкая кнопка", en: "Liquid Button" },
      description: { 
        ru: "Кнопка с эффектом жидкости при наведении.", 
        en: "A button with a liquid hover effect." 
      },
      type: "animation",
      codeSnippet: `.liquid-button { filter: url('#liquid'); }`,
      previewUrl: null,
    });
    await storage.createElement({
      title: { ru: "Неоновый прелоадер", en: "Neon Preloader" },
      description: { 
        ru: "Светящийся круговой прелоадер.", 
        en: "Glowing circular preloader." 
      },
      type: "preloader",
      codeSnippet: `<div className="animate-spin ..."></div>`,
      previewUrl: null,
    });
  }
}
