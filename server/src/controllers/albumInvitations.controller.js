import prisma from "../lib/prisma.js";

export const sendInvitations = async (req, res) => {
  try {
    const { id } = req.params;
const album = await prisma.albums.findUnique({
  where: {
    id,
  },
});

if (!album) {
  return res.status(404).json({
    error: "Album not found",
  });
}

if (album.owner_id !== sender_id) {
  return res.status(403).json({
    error: "You are not allowed to invite members to this album",
  });
}
    const { receivers } = req.body;
    const sender_id = req.user.id;

    for (const receiver_id of receivers) {

      const existingInvitation =
  await prisma.album_invitations.findFirst({
    where: {
      album_id: id,
      receiver_id,
    },
  });

if (existingInvitation) {
  console.log(
    `Invitation already exists for ${receiver_id}`
  );
  continue;
}

      const invitation = await prisma.album_invitations.create({
        data: {
          album_id: id,
          sender_id,
          receiver_id,
        },
      });
console.log({
  sender_id,
  receiver_id,
  type: "album_invite",
  is_read: false,
  album_invitation_id: invitation.id,
});

      const notification = await prisma.notifications.create({
  data: {
    receiver_id,
    sender_id,
    type: "album_invite",
    is_read: false,
    album_invitation_id: invitation.id,
  },
});
    }

    res.json({
      message: "Invitations sent",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Error sending invitations",
    });
  }
};

export const getReceivedInvitations = async (req, res) => {
  try {
    const userId = req.user.id;
    const invitations =
      await prisma.album_invitations.findMany({
        where: {
          receiver_id: userId,
          status: "pending",
        },

        include: {
          albums: true,

          sender: {
            select: {
              id: true,
              username: true,
              avatar_url: true,
            },
          },
        },

        orderBy: {
          created_at: "desc",
        },
      });

    res.json(invitations);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Error loading invitations",
    });
  }
};

export const acceptInvitation = async (req, res) => {
  try {
    const { id } = req.params;

    const invitation =
      await prisma.album_invitations.findUnique({
        where: { id },
      });

    if (!invitation) {
      return res.status(404).json({
        error: "Invitation not found",
      });
    }

    if (invitation.receiver_id !== req.user.id) {
  return res.status(403).json({
    error: "You are not allowed to accept this invitation",
  });
}

    await prisma.$transaction([
      prisma.album_members.create({
        data: {
          album_id: invitation.album_id,
          user_id: invitation.receiver_id,
          role: "member",
        },
      }),

      prisma.notifications.deleteMany({
    where: {
      album_invitation_id: id,
    },
  }),

      prisma.album_invitations.delete({
        where: { id },
      }),
    ]);

    res.json({
      message: "Invitation accepted",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Error accepting invitation",
    });
  }
};

export const declineInvitation = async (req, res) => {
  try {
    const { id } = req.params;
const invitation =
  await prisma.album_invitations.findUnique({
    where: { id },
  });

if (!invitation) {
  return res.status(404).json({
    error: "Invitation not found",
  });
}

if (invitation.receiver_id !== req.user.id) {
  return res.status(403).json({
    error: "You are not allowed to decline this invitation",
  });
}

    await prisma.$transaction([
  prisma.notifications.deleteMany({
    where: {
      album_invitation_id: id,
    },
  }),

  prisma.album_invitations.delete({
    where: { id },
  }),
]);

    res.json({
      message: "Invitation declined",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Error declining invitation",
    });
  }
};