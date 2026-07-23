import prisma from '../lib/prisma.js';

export const getNotificationsByUserId = async (req, res) => {
  try {
    const { userId } = req.params;

    const userNotifications = await prisma.notifications.findMany({
  where: {
    receiver_id: userId,
  },

  orderBy: {
    created_at: "desc",
  },

  include: {
    users_notifications_sender_idTousers: {
      select: {
        id: true,
        username: true,
        avatar_url: true,
      },
    },

    photos: {
      select: {
        id: true,
        img_url: true,
      },
    },

    comments: {
      select: {
        id: true,
        content: true,
      },
    },
    album_invitations: {
      include: {
        albums: {
          select: {
            id: true,
            title: true,
            cover_url: true,
          },
        },
      },
    },
  },
});

    const formatted = userNotifications.map((notification) => ({
  id: notification.id,
  type: notification.type,
  is_read: notification.is_read,
  created_at: notification.created_at,

  sender: notification.users_notifications_sender_idTousers,

  photo: notification.photos,

  comment: notification.comments,

  invitation: notification.album_invitations
    ? {
        id: notification.album_invitations.id,
        album: notification.album_invitations.albums,
      }
    : null,
}));

    res.json(formatted);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "error fetching user notifications",
    });
  }
};

export const markAsRead = async (req, res) => {
    try {
        const {id} = req.params;
        const read = await prisma.notifications.update({
            where: { id: Number(id) },
            data: { is_read: true },
        });
        res.json(read);
    } catch(error) {
        console.log(error);
        res.status(500).json({error: 'error marking notification as read'});
    }
};

export const markAllAsRead = async (req, res) => {
    try{
        const {userId} = req.params;
        await prisma.notifications.updateMany({
            where: { receiver_id: userId, is_read: false },
            data: { is_read: true },
        });
        res.send();
    } catch(error){
        console.log(error);
        res.status(500).json({error: 'error marking notifications as read'});
    }
};

export const deleteNotification = async (req, res) => {
    try{
        const {id} = req.params;
        await prisma.notifications.delete({ where: {id: Number(id)} });
        res.status(204).send();
    } catch(error) {
        console.log(error);
        res.status(500).json({error: 'error marking notifications as read'});
    }
};