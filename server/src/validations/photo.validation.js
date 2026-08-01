import { z } from "zod";

export const photoIdSchema = z.object({
  id: z.string().uuid(),
});

export const userPhotosSchema = z.object({
  userId: z.string().uuid(),
});

export const uploadPhotoSchema = z.object({
  category_id: z.string().uuid().optional(),

  description: z
    .string()
    .trim()
    .max(1000)
    .optional(),

  visibility: z.enum(["public", "private"]).optional(),
});

export const updatePhotoSchema = z.object({
  category_id: z
    .string()
    .uuid()
    .optional(),

  description: z
    .string()
    .trim()
    .max(1000)
    .optional(),

  visibility: z
    .enum(["public", "private"])
    .optional(),
});