import prisma from "../lib/prisma.js";

export const getCommentsByPhotoId = async (req, res) => {
  try {
    const { photoId } = req.params;

    const comments = await prisma.comments.findMany({
      where: { photo_id: photoId },
      orderBy: { created_at: "asc" },
      include: {
        users: {
          select: {
            id: true,
            username: true,
            avatar_url: true,
          },
        },
      },
    });

    const commentMap = {};
    const topLevelComments = [];

    comments.forEach((comment) => {
      comment.replies = [];
      commentMap[comment.id] = comment;
    });

    comments.forEach((comment) => {
      if (comment.parent_comment_id === null) {
        topLevelComments.push(comment);
      } else if (commentMap[comment.parent_comment_id]) {
        commentMap[comment.parent_comment_id].replies.push(comment);
      }
    });

    res.json(topLevelComments);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "error fetching the comments",
    });
  }
};

export const createComment = async (req, res) => {
  try {
    const { photo_id, parent_comment_id, content } = req.body;
    const user_id = req.user.id;
const photo = await prisma.photos.findUnique({
    where: {
        id: photo_id,
    },
});

if (!photo) {
    return res.status(404).json({
        error: "Photo not found",
    });
}
    if (!photo_id || !content?.trim()) {
      return res.status(400).json({
        error: "Photo and comment content are required",
      });
    }

    const newComment = await prisma.comments.create({
      data: {
        user_id,
        photo_id,
        parent_comment_id,
        content: content.trim(),
      },
      include: {
        users: {
          select: {
            id: true,
            username: true,
            avatar_url: true,
          },
        },
      },
    });

    if (parent_comment_id) {
      const parentComment = await prisma.comments.findUnique({
        where: {
          id: parent_comment_id,
        },
        include: {
          users: {
            select: {
              id: true,
              notify_on_comment: true,
            },
          },
        },
      });

      if (
        parentComment &&
        parentComment.user_id !== user_id &&
        parentComment.users.notify_on_comment
      ) {
        await prisma.notifications.create({
          data: {
            receiver_id: parentComment.user_id,
            sender_id: user_id,
            photo_id,
            comment_id: newComment.id,
            type: "reply",
          },
        });
      }
    } else {
      const photo = await prisma.photos.findUnique({
        where: {
          id: photo_id,
        },
        include: {
          users: {
            select: {
              id: true,
              notify_on_comment: true,
            },
          },
        },
      });

      if (
        photo &&
        photo.user_id !== user_id &&
        photo.users.notify_on_comment
      ) {
        await prisma.notifications.create({
          data: {
            receiver_id: photo.user_id,
            sender_id: user_id,
            photo_id,
            type: "comment",
          },
        });
      }
    }

    res.status(201).json(newComment);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "error creating the comment",
    });
  }
};

export const updateComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;

    const comment = await prisma.comments.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!comment) {
      return res.status(404).json({
        error: "Comment not found",
      });
    }

    if (comment.user_id !== req.user.id) {
      return res.status(403).json({
        error: "You are not allowed to edit this comment",
      });
    }

    const updatedComment = await prisma.comments.update({
      where: {
        id: Number(id),
      },
      data: {
        content: content.trim(),
        updated_at: new Date(),
      },
    });

    res.json(updatedComment);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "error updating the comment",
    });
  }
};

export const deleteComment = async (req, res) => {
  try {
    const { id } = req.params;

    const comment = await prisma.comments.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!comment) {
      return res.status(404).json({
        error: "Comment not found",
      });
    }

    if (comment.user_id !== req.user.id) {
      return res.status(403).json({
        error: "You are not allowed to delete this comment",
      });
    }

    await prisma.comments.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(204).send();
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "error deleting the comment",
    });
  }
};