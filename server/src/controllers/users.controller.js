import prisma from '../lib/prisma.js';
import cloudinary from '../lib/cloudinary.js';

export const getAllUsers = async (req, res) => {
    try{
        const users = await prisma.users.findMany();
        res.json(users);
    } catch(error) {
        console.log(error);
        res.status(500).json({ error: 'error fetching users' });
    }
};

export const getUserById = async (req, res) => {
    try{
        const {id} = req.params;   // const id = req.params.id;
        const user = await prisma.users.findUnique({ where: {id} });
        if (!user) {
            return res.status(404).json({ error: 'user not found' });
        }
        res.json(user);
    } catch(error) {
        console.log(error);
        res.status(500).json({ error: 'error fetching user' });
    }
};

export const createUser = async (req, res) => {
    try{
        const { username, email, password_hash, date_of_birth } = req.body;
        const newUser = await prisma.users.create({
            data: {
                username,
                email,
                password_hash,
                date_of_birth: new Date(date_of_birth)
            }
        });
        res.status(201).json(newUser);
    } catch(error){
        console.log(error);
        res.status(500).json({ error: 'error creating the user' });
    }
};

export const updateUser = async (req, res) => {
    try{
        const {id} = req.params;
        const { display_name, bio, avatar_url, city, country, is_private, default_category_id, default_visibility, auto_extract_exif, show_exif_data, notify_on_like, notify_on_comment} = req.body;
        const updatedUser = await prisma.users.update({
            where: {id},
            data: {
                display_name,
                bio,
                avatar_url,
                city,
                country,
                is_private,
                default_category_id,
                default_visibility,
                auto_extract_exif,
                show_exif_data,
                notify_on_like,
                notify_on_comment,
                updated_at: new Date(),
            }
        });
        res.status(200).json(updatedUser);
    } catch(error){
        console.log(error);
        res.status(500).json({ error: 'error updating the user' });
    }
};

export const updateEmail = async (req, res) => {
    try{
        const {id} = req.params;
        const {email} = req.body;
        const updatedUser = await prisma.users.update({
            where: {id},
            data: { email, email_verified: false, updated_at: new Date() },
        });
        res.json(updatedUser);
    } catch(error) {
        console.log(error);
        res.status(500).json({error: 'error updating email'});
    }
};

export const deleteUser = async (req, res) => {
    try{
        const {id} = req.params;
        const deletedUser = await prisma.users.update({
            where: {id},
            data: {deleted_at: new Date()}
        });
        res.json({ message: 'user account deactivated', user: deletedUser });
    } catch(error){
        console.log(error);
        res.status(500).json({ error: 'error deleting the user' });
    }
};

export const getUserProfile = async (req, res) => {
  try {
    const { id } = req.params;

    const userProfile = await prisma.users.findUnique({
      where: { id },

      include: {
        photos: {
          include: {
            categories: true,
            _count: {
              select: {
                likes: true,
                comments: true,
              },
            },
          },
          orderBy: {
            created_at: "desc",
          },
        },

        albums: {
  orderBy: {
    created_at: "desc",
  },
  include: {
    album_members: {
      include: {
        users: {
          select: {
            id: true,
            username: true,
            avatar_url: true,
          },
        },
      },
    },
    album_photos: {
      include: {
        photos: {
          select: {
            img_url: true,
          },
        },
      },
    },
  },
},

        _count: {
          select: {
            photos: true,
            albums: true,
          },
        },
      },
    });

    if (!userProfile) {
      return res.status(404).json({
        error: "User not found",
      });
    }

    const likesReceived = userProfile.photos.reduce(
      (total, photo) => total + photo._count.likes,
      0
    );

const albums = userProfile.albums.map((album) => ({
  ...album,

  photosCount: album.album_photos.length,

  users: album.album_members.map((member) => ({
    id: member.users.id,
    username: member.users.username,
    avatar_url: member.users.avatar_url,
  })),

  cover_url:
    album.cover_url ||
    album.album_photos[0]?.photos.img_url ||
    null,
}));

res.json({
  ...userProfile,

  albums,

  photos_count: userProfile._count.photos,

  albums_count: userProfile._count.albums,

  likes_received: likesReceived,
});
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Error loading user profile",
    });
  }
};

export const getUserStorageUsage = async (req, res) => {
  try {
    const { id } = req.params;

    const [photos, albums] = await Promise.all([
      prisma.photos.findMany({
        where: { user_id: id },
        select: {
          file_size: true,
        },
      }),

      prisma.albums.count({
        where: {
          owner_id: id,
        },
      }),
    ]);

    const used_bytes = photos.reduce(
      (total, photo) => total + photo.file_size,
      0
    );

    const photos_count = photos.length;

    const average_photo_size =
      photos_count > 0
        ? Math.round(used_bytes / photos_count)
        : 0;

    res.json({
      used_bytes,
      quota_bytes: 500 * 1024 * 1024, // 500 MB
      photos_count,
      albums_count: albums,
      average_photo_size,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "error getting storage usage",
    });
  }
};

export const uploadAvatar = async (req, res) => {
  try {
    const { id } = req.params;

    if (!req.file) {
      return res.status(400).json({ error: 'no image file provided' });
    }

    const cloudinaryResult = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: 'photo_app/avatars' },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      stream.end(req.file.buffer);
    });

    const updatedUser = await prisma.users.update({
      where: { id },
      data: { avatar_url: cloudinaryResult.secure_url, updated_at: new Date() },
    });

    res.json(updatedUser);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'error uploading avatar' });
  }
};
