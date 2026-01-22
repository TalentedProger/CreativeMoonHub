import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type InsertElement } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useElements(type?: string) {
  return useQuery({
    queryKey: [api.elements.list.path, type],
    queryFn: async () => {
      // Manually building query string since buildUrl handles path params primarily
      const url = type 
        ? `${api.elements.list.path}?type=${encodeURIComponent(type)}` 
        : api.elements.list.path;
        
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch elements");
      return api.elements.list.responses[200].parse(await res.json());
    },
  });
}

export function useElement(id: number) {
  return useQuery({
    queryKey: [api.elements.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.elements.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch element");
      return api.elements.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

export function useCreateElement() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertElement) => {
      const validated = api.elements.create.input.parse(data);
      const res = await fetch(api.elements.create.path, {
        method: api.elements.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = await res.json();
          throw new Error(error.message || "Validation failed");
        }
        throw new Error("Failed to create element");
      }
      return api.elements.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.elements.list.path] });
      toast({
        title: "Success",
        description: "Element added to library",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
