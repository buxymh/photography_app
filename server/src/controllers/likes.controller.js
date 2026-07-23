import prisma from '../lib/prisma.js';

export const likePhoto = async (req, res) => {
    try{
        const { user_id, photo_id } = req.body;

        const likeExists = await prisma.likes.findUnique({
            where: {user_id_photo_id: {user_id, photo_id} },
        });
        if (likeExists) {
            return res.status(409).json({message: 'user already liked this photo'});
        }

        const newLike = await prisma.likes.create({
            data: {
                user_id,
                photo_id
            }
        });

        const photo = await prisma.photos.findUnique({ 
            where: {id: photo_id},
            include: { users: { select: {id:true, notify_on_like:true} } },
        });
        if (photo && photo.user_id !== user_id && photo.users.notify_on_like) {
            await prisma.notifications.create({ 
                data: {
                    receiver_id: photo.user_id,
                    sender_id: user_id,
                    photo_id: photo_id,
                    type: 'like',
                },
            });
        }

        res.status(201).json(newLike);
    } catch(error) {
        console.log(error);
        res.status(500).json({ error: 'error liking the photo' });
    }
};

export const unlikePhoto = async (req, res) => {
    try{
        const { user_id, photo_id } = req.body;
        await prisma.likes.delete({
            where: { user_id_photo_id: {user_id, photo_id} },
        });
        res.status(204).send();
    } catch(error) {
        console.log(error);
        res.status(500).json({ error: 'error unliking the photo' });
    }
};

export const getLikesByPhotoId = async (req, res) => {
    try{
        const {photoId} = req.params;
        const likes = await prisma.likes.count({ where: {photo_id: photoId} });
        res.json({photo_id: photoId, like_count: likes});
    } catch(error) {
        console.log(error);
        res.status(500).json({ error: 'error fetching likes' });
    }
};

export const checkUserLiked = async (req, res) => {
    try{
        const { userId, photoId } = req.params;
        const like = await prisma.likes.findUnique({
            where: { user_id_photo_id: {user_id: userId, photo_id: photoId} },
        });
        res.json({ liked: !!like });
    } catch(error) {
        console.log(error);
        res.status(500).json({ error: 'error checking the like' });
    }
};

export const getLikedPhotosByUserId = async (req, res) => {
  try {
    const { userId } = req.params;

    const likes = await prisma.likes.findMany({
      where: { user_id: userId },
      orderBy: { created_at: 'desc' },
      include: {
        photos: {
          include: {
            users: { select: { id: true, username: true, avatar_url: true } },
            categories: true,
            _count: { select: { likes: true, comments: true } },
          },
        },
      },
    });

    const likedPhotos = likes.map((like) => like.photos);

    res.json(likedPhotos);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'error fetching liked photos' });
  }
};