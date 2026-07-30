import { z } from "zod";

const visibility = z.enum(["public", "private"]);

const uuid = z.string().uuid();

export const createAlbumSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1)
    .max(100),

  cover_url: z
    .string()
    .trim()
    .url()
    .nullable()
    .optional()
    .or(z.literal("")),

  visibility: visibility.default("public"),

  members: z
    .array(uuid)
    .default([]),
});

export const updateAlbumSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(1)
      .max(100)
      .optional(),

    cover_url: z
      .string()
      .trim()
      .url()
      .optional()
      .or(z.literal("")),

    visibility: visibility.optional(),
  })
  .refine(
    (data) => Object.keys(data).length > 0,
    {
      message: "Nothing to update.",
    }
  );

export const addPhotoToAlbumSchema = z.object({
  album_id: uuid,
  photo_id: uuid,
});

export const removePhotoFromAlbumSchema = z.object({
  album_id: uuid,
  photo_id: uuid,
});

export const inviteMembersSchema = z.object({
  members: z
    .array(uuid)
    .min(1),
});

/* ---------- Params ---------- */

export const albumIdSchema = z.object({
  id: uuid,
});

export const userAlbumsSchema = z.object({
  userId: uuid,
});

export const removeMemberSchema = z.object({
  id: uuid,
  userId: uuid,
});