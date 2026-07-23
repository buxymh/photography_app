import prisma from "../lib/prisma.js";

export const sendInvitations = async (req, res) => {
  try {
    const { id } = req.params;
    const { sender_id, receivers } = req.body;

    console.log("Album:", id);
    console.log("Sender:", sender_id);
    console.log("Receivers:", receivers);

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

console.log("Creating invitation...");

      const invitation = await prisma.album_invitations.create({
        data: {
          album_id: id,
          sender_id,
          receiver_id,
        },
      });

      console.log("Invitation created:", invitation.id);

      console.log("Creating notification...");

      console.log(">>> ABOUT TO CREATE NOTIFICATION <<<");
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

      console.log("Notification created:", notification.id);
    }

    res.json({
      message: "Invitations sent",
    });
  } catch (error) {
    console.log("========== ERROR ==========");
    console.dir(error, { depth: null });
    console.log("===========================");

    res.status(500).json({
      error: "Error sending invitations",
    });
  }
};

export const getReceivedInvitations = async (req, res) => {
  try {
    const { userId } = req.params;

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