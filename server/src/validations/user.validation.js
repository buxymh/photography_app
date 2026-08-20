import { z } from "zod";

export const updateUserSchema = z.object({

username: z
  .string()
  .trim()
  .min(3)
  .max(30)
  .regex(/^[a-zA-Z0-9_.]+$/, {
    message: "Username can only contain letters, numbers, dots, and underscores.",
  })
  .optional(),

  display_name: z
    .string()
    .trim()
    .min(2)
    .max(50)
    .optional(),

  bio: z
    .string()
    .trim()
    .max(500)
    .optional(),

  city: z
    .string()
    .trim()
    .max(100)
    .optional(),

  country: z
    .string()
    .trim()
    .max(100)
    .optional(),

  is_private: z
    .boolean()
    .optional(),

  default_category_id: z
    .string()
    .uuid()
    .nullable()
    .optional(),

  default_visibility: z
    .enum(["public", "private"])
    .optional(),

  auto_extract_exif: z
    .boolean()
    .optional(),

  show_exif_data: z
    .boolean()
    .optional(),

  notify_on_like: z
    .boolean()
    .optional(),

  notify_on_comment: z
    .boolean()
    .optional(),
});

export const updateEmailSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email(),
});

export const updatePasswordSchema = z.object({
  current_password: z
    .string()
    .min(1),

  new_password: z
    .string()
    .min(8)
    .max(100),
});

export const uploadAvatarSchema = z.object({});