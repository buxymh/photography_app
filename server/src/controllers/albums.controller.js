import prisma from "../lib/prisma.js";

export const createAlbum = async (req, res) => {
  try {
    const {
      owner_id,
      title,
      cover_url,
      visibility,
      members = [],
    } = req.body;

    const album = await prisma.$transaction(async (tx) => {
      // Create album
      const newAlbum = await tx.albums.create({
        data: {
          owner_id,
          title,
          cover_url,
          visibility,
        },
      });

      // Owner becomes admin
      await tx.album_members.create({
        data: {
          album_id: newAlbum.id,
          user_id: owner_id,
          role: "admin",
        },
      });

      // Add invited users
      if (members.length > 0) {
        await tx.album_members.createMany({
          data: members.map((userId) => ({
            album_id: newAlbum.id,
            user_id: userId,
            role: "member",
          })),
          skipDuplicates: true,
        });
      }

      return newAlbum;
    });

    res.status(201).json(album);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "Error creating album",
    });
  }
};

export const updateAlbum = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      title,
      cover_url,
      visibility,
    } = req.body;

    const updatedAlbum = await prisma.albums.update({
      where: { id },
      data: {
        ...(title !== undefined && { title }),
        ...(cover_url !== undefined && { cover_url }),
        ...(visibility !== undefined && { visibility }),
      },
    });

    res.json(updatedAlbum);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "error updating the album",
    });
  }
};

export const deleteAlbum = async (req, res) => {
    try{
        const {id} = req.params;
        await prisma.albums.delete({ where: {id} });
        res.json({ message: 'album deleted' });
    } catch(error) {
        console.log(error);
        res.status(500).json({error: 'error deleting the album'});
    }
};

export const getAlbumsByUserId = async (req, res) => {
  try {
    const { userId } = req.params;

    const userAlbums = await prisma.albums.findMany({
      where: {
        owner_id: userId,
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
        _count: {
          select: {
            album_photos: true,
          },
        },
      },
      orderBy: {
        created_at: "desc",
      },
    });

    const albums = userAlbums.map((album) => ({
      ...album,
      users: album.album_members.map((m) => m.users),
      photosCount: album._count.album_photos,
    }));

    res.json(albums);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "error fetching user albums",
    });
  }
};

export const getAlbumById = async (req, res) => {
    try{
        const {id} = req.params;
        const album = await prisma.albums.findUnique({ 
            where: {id},
            include: {
    album_members: {
        include: {
            users: true
        }
    },
    album_photos: {
        include: {
            photos: true
        }
    }
},
        });

        if (!album) {
            return res.status(404).json({ error: 'album not found' });
        }

        res.json(album);
    } catch(error) {
        console.log(error);
        res.status(500).json({error: 'error fetching album'});
    }
};

export const inviteMembers = async (req, res) => {
  try {
    const { id } = req.params;
    const { members } = req.body;

    if (!members.length) {
      return res.json({ message: "nothing to add" });
    }

    await prisma.album_members.createMany({
      data: members.map((userId) => ({
        album_id: id,
        user_id: userId,
        role: "member",
      })),
      skipDuplicates: true,
    });

    res.json({
      message: "members invited",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "error inviting members",
    });
  }
};

export const removeMember = async (req, res) => {
  try {
    const { id, userId } = req.params;

    await prisma.album_members.delete({
      where: {
        album_id_user_id: {
          album_id: id,
          user_id: userId,
        },
      },
    });

    res.json({
      message: "member removed",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "error removing member",
    });
  }
};

export const addPhotoToAlbum = async (req, res) => {
    try{
        const { album_id, photo_id } = req.body;
        const albumPhoto = await prisma.album_photos.create({
            data: {
                album_id,
                photo_id,
            },
        });
        res.status(201).json(albumPhoto);
    } catch(error) {
        console.log(error);
        res.status(500).json({error: 'error adding photo to album'});
    }
};

export const removePhotoFromAlbum = async (req, res) => {
    try{
        const { album_id, photo_id } = req.body;
        await prisma.album_photos.delete({
            where: {
                album_id_photo_id: { album_id, photo_id },
            },
        });
        res.status(204).json({ message: 'photo deleted from the album' });
    } catch(error) {
        console.log(error);
        res.status(500).json({error: 'error removing photo from album'});
    }
};