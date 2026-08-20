import prisma from "../lib/prisma.js";

export const likePhoto = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { photo_id } = req.body;
const photo = await prisma.photos.findUnique({
  where: {
    id: photo_id,
  },
  include: {
    users: {
      select: {
        id: true,
        notify_on_like: true,
      },
    },
  },
});

if (!photo) {
  return res.status(404).json({
    error: "Photo not found",
  });
}
    const likeExists = await prisma.likes.findUnique({
      where: {
        user_id_photo_id: {
          user_id,
          photo_id,
        },
      },
    });

    if (likeExists) {
      return res.status(409).json({
        message: "User already liked this photo",
      });
    }

    const newLike = await prisma.likes.create({
      data: {
        user_id,
        photo_id,
      },
    });

    if (
      photo &&
      photo.user_id !== user_id &&
      photo.users.notify_on_like
    ) {
      await prisma.notifications.create({
        data: {
          receiver_id: photo.user_id,
          sender_id: user_id,
          photo_id,
          type: "like",
        },
      });
    }

    res.status(201).json(newLike);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "Error liking the photo",
    });
  }
};

export const unlikePhoto = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { photo_id } = req.body;
const like = await prisma.likes.findUnique({
  where: {
    user_id_photo_id: {
      user_id,
      photo_id,
    },
  },
});

if (!like) {
  return res.status(404).json({
    error: "Like not found",
  });
}
    await prisma.likes.delete({
      where: {
        user_id_photo_id: {
          user_id,
          photo_id,
        },
      },
    });
await prisma.notifications.deleteMany({
  where: {
    sender_id: user_id,
    photo_id,
    type: "like",
  },
});
    res.status(204).send();
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "Error unliking the photo",
    });
  }
};

export const getLikesByPhotoId = async (req, res) => {
  try {
    const { photoId } = req.params;

    const likes = await prisma.likes.count({
      where: {
        photo_id: photoId,
      },
    });

    res.json({
      photo_id: photoId,
      like_count: likes,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "Error fetching likes",
    });
  }
};

export const checkUserLiked = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { photoId } = req.params;

    const like = await prisma.likes.findUnique({
      where: {
        user_id_photo_id: {
          user_id,
          photo_id: photoId,
        },
      },
    });

    res.json({
      liked: !!like,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "Error checking like",
    });
  }
};

export const getLikedPhotosByUserId = async (req, res) => {
  try {
    const { userId } = req.params;

    const likes = await prisma.likes.findMany({
      where: {
        user_id: userId,
      },
      orderBy: {
        created_at: "desc",
      },
      include: {
        photos: {
          include: {
            users: {
              select: {
                id: true,
                username: true,
                avatar_url: true,
              },
            },
            categories: true,
            _count: {
              select: {
                likes: true,
                comments: true,
              },
            },
          },
        },
      },
    });

    const likedPhotos = likes
      .map((like) => like.photos)
      .filter((photo) => photo && photo.visibility === "public");

    res.json(likedPhotos);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "Error fetching liked photos",
    });
  }
};