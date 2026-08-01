import { z } from "zod";

export const photoCommentsSchema = z.object({
  photoId: z.string().uuid(),
});

export const commentIdSchema = z.object({
  id: z.number().int().positive(),
});

export const createCommentSchema = z.object({
  photo_id: z.string().uuid(),
  content: z.string().trim().min(1).max(1000),
});

export const updateCommentSchema = z.object({
  content: z.string().trim().min(1).max(1000),
});