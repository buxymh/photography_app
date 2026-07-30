import prisma from '../lib/prisma.js';
import exifr from 'exifr';
import cloudinary from '../lib/cloudinary.js';

export const getAllPhotos = async (req, res) => { 
    const currentUserId = req.user.id;
    try {
        const photos = await prisma.photos.findMany({
            where: {
                visibility: 'public',
                users:{
                    deleted_at:null,
                    is_private: false,
                },
                NOT: [
                    {user_id: currentUserId},
                    {
                        likes: { some: {user_id: currentUserId} },
                    },
                ],
            },
            orderBy: {created_at: 'desc'},
            include: {
                users: {
                    select: {id: true, username: true, avatar_url: true},
                },
                categories: true,
                _count: {
                    select: {likes: true, comments: true},
                },
            },
        });
        
        res.json(photos);
    } catch(error) {
        console.log(error);
        res.status(500).json({ error: 'error fetching photos' });
    }
};

export const getPhotoById = async (req, res) => {
    try {
        const {id} = req.params;   //const id = req.params.id;
        const photo = await prisma.photos.findUnique({ 
            where: {id},
            include: {
                exif_data: true,
                users: {
                    select: { id: true, username: true, display_name: true, avatar_url: true },
                },
                categories: true,
                _count: {
                    select: {likes: true},
                },
            },
        });

        if (!photo) { 
            return res.status(404).json({ error: 'photo not found' });
         }
if (
    photo.visibility === "private" &&
    photo.user_id !== req.user?.id
) {
    return res.status(403).json({
        error: "This photo is private",
    });
}

        res.json(photo);
    } catch(error) {
        console.log(error);
        res.status(500).json({ error: 'error fetching the photo' });
    }
};

/*
export const createPhoto = async (req, res) => {
    try{
        const { user_id, category_id, description, img_url, width, height, file_size, img_format } = req.body;
        const newPhoto = await prisma.photos.create({
            data: {
                user_id,
                category_id,
                description,
                img_url,
                width,
                height,
                file_size,
                img_format,
            },
        });
        res.status(201).json(newPhoto);
    } catch(error){
        console.log(error);
        res.status(500).json({ error: 'error creating the photo' });
    }
};
*/

export const uploadPhoto = async (req, res) => {
    try{
        const { category_id, description, visibility } = req.body;
        const user_id = req.user.id;
const normalizedDescription =
    description?.trim() || null;
        if (!req.file) {
            return res.status(400).json({ error: 'no image file provided' });
        }

        let exifResult = null;
        try{
            exifResult = await exifr.parse(req.file.buffer);
        } catch(exifError) {
            exifResult = null;
        }

        const cloudinaryResult = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                { folder: 'photo_app' },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            );
            stream.end(req.file.buffer);
        });

        const formatMap = {
            jpg: 'jpeg',
            jpeg: 'jpeg',
            png: 'png',
            webp: 'webp',
            heif: 'heif',
            tiff: 'tiff',
        };
        const normalizedFormat = formatMap[cloudinaryResult.format] || cloudinaryResult.format;

        const newPhoto = await prisma.photos.create({
            data: {
                user_id,
                category_id,
                description: normalizedDescription,
                visibility: visibility || "public",
                img_url: cloudinaryResult.secure_url,
                width: cloudinaryResult.width,
                height: cloudinaryResult.height,
                file_size: cloudinaryResult.bytes,
                img_format: normalizedFormat,
            },
        });

        if (exifResult) {
            await prisma.exif_data.create({
                data: {
                    photo_id: newPhoto.id,
                    camera_make: exifResult.Make || null,
                    camera_model: exifResult.Model || null,
                    lens_model: exifResult.LensModel || null,
                    focal_length: exifResult.FocalLength || null,
                    iso: exifResult.ISO || null,
                    aperture: exifResult.FNumber || null,
                    shutter_speed: exifResult.ExposureTime ? `1/${Math.round(1 / exifResult.ExposureTime)}` : null,
                    white_balance: exifResult.white_balance?.toString() || null,
                },
            });
        }

        res.status(201).json(newPhoto);
    } catch(error) {
        console.log(error);
        if(cloudinaryResult){
      await cloudinary.uploader.destroy(publicId);
   }
        res.status(500).json({ error: 'error uploading photo' });
    }
};

export const updatePhoto = async (req, res) => {
    try {
        const {id} = req.params;
        const { description, category_id, visibility } = req.body;
        const normalizedDescription = description?.trim() || null;
const photo = await prisma.photos.findUnique({
  where: {
    id,
  },
});
if (!photo) {
  return res.status(404).json({
    error: "photo not found",
  });
}
if (photo.user_id !== req.user.id) {
  return res.status(403).json({
    error: "You are not allowed to edit this photo",
  });
}
        const updatedPhoto = await prisma.photos.update({
            where: {id},
            // data: { description, category_id, visibility, updated_at: new Date() },
data: {
    ...(description !== undefined && { description: normalizedDescription }),
    ...(category_id !== undefined && { category_id }),
    ...(visibility !== undefined && { visibility }),
    updated_at: new Date(),
}
        });
        res.json(updatedPhoto);
    } catch(error){
        console.log(error);
        res.status(500).json({ error: 'error updating the photo' });
    }
};

export const deletePhoto = async (req, res) => {
    try {
        const {id} = req.params;
const photo = await prisma.photos.findUnique({
  where: {
    id,
  },
});
if (!photo) {
  return res.status(404).json({
    error: "photo not found",
  });
}
if (photo.user_id !== req.user.id) {
  return res.status(403).json({
    error: "You are not allowed to delete this photo",
  });
}
        await prisma.photos.delete( { where: {id} });
        res.status(204).send();
    } catch(error){
        console.log(error);
        res.status(500).json({ error: 'error deleting the photo' });
    }
};

export const getPhotosByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const isOwner = req.user?.id === userId;
const photos = await prisma.photos.findMany({
    where: {
        user_id: userId,
        ...(isOwner ? {} : { visibility: "public" }),
    },
      include: {
        categories: true,
        _count: { select: { likes: true, comments: true } },
      },
      orderBy: { created_at: 'desc' },
    });

    res.json(photos);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'error fetching user photos' });
  }
};