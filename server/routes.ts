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
    const projects = await storage.getProjects();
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
    const elements = await storage.getElements(type);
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
      title: "Neon Commerce",
      description: "A futuristic e-commerce platform with 3D product previews and real-time inventory tracking.",
      imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000",
      projectUrl: "https://example.com/neon",
      tags: ["React", "Three.js", "Stripe"],
    });
    await storage.createProject({
      title: "Cyber Dashboard",
      description: "Analytics dashboard for managing IoT devices with data visualization.",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
      projectUrl: "https://example.com/dashboard",
      tags: ["Vue", "D3.js", "Firebase"],
    });
    await storage.createProject({
      title: "Sokurov Tech v1",
      description: "Previous version of the personal portfolio site.",
      imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1000",
      projectUrl: "https://example.com/v1",
      tags: ["HTML/CSS", "Vanilla JS"],
    });
  }

  const existingElements = await storage.getElements();
  if (existingElements.length === 0) {
    await storage.createElement({
      title: "Liquid Button",
      description: "A button with a liquid hover effect using SVG filters.",
      type: "animation",
      codeSnippet: `/* CSS */\n.liquid-button {\n  filter: url('#liquid');\n}`,
      previewUrl: null,
    });
    await storage.createElement({
      title: "Neon Preloader",
      description: "Circular glowing preloader.",
      type: "preloader",
      codeSnippet: `// React Component\n<div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-500"></div>`,
      previewUrl: null,
    });
    await storage.createElement({
      title: "Magnetic Cursor",
      description: "Custom cursor that snaps to interactive elements.",
      type: "cursor",
      codeSnippet: `// Hook logic for magnetic effect...`,
      previewUrl: null,
    });
     await storage.createElement({
      title: "Cyberpunk Palette",
      description: "High contrast neon colors.",
      type: "palette",
      codeSnippet: `const colors = {\n  neonPurple: '#b026ff',\n  matrixGreen: '#00ff41'\n}`,
      previewUrl: null,
    });
  }
}
