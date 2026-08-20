import { useEffect, useState, } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  MessageCircle,
  CornerDownRight,
  Trash2,
  CheckCheck,
  UserPlus,
} from "lucide-react";

import {
  getNotificationsByUserId,
  markAsRead,
  markAllAsRead,
  deleteNotification,
} from "../api/notifications.api";
import {
  acceptInvitation,
  declineInvitation,
} from "../api/notifications.api";

import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/layout/PageHeader";
import Avatar from "../components/common/Avatar";
import toast from "react-hot-toast";

//const  = "a46cc284-4c32-4bab-90a9-edd3eab73a37";

const notificationTypes = {
  like: {
    text: "liked your photo",
    icon: Heart,
    color: "text-red-500",
  },

  comment: {
    text: "commented on your photo",
    icon: MessageCircle,
    color: "text-blue-500",
  },

  reply: {
    text: "replied to your comment",
    icon: CornerDownRight,
    color: "text-emerald-500",
  },

  album_invite: {
    text: "invited you to an album",
    icon: UserPlus,
    color: "text-purple-500",
  },
};
export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  
useEffect(() => {
  async function loadNotifications() {
    try {
      setLoading(true);

      const response = await getNotificationsByUserId(
        
      );

      setNotifications(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  loadNotifications();
}, []);

  async function handleMarkAsRead(id) {
    try {
      await markAsRead(id);

      setNotifications((previous) =>
        previous.map((notification) =>
          notification.id === id
            ? {
                ...notification,
                is_read: true,
              }
            : notification
        )
      );
    } catch (error) {
      console.log(error);
    }
  }

  async function handleMarkAllAsRead() {
    try {
      await markAllAsRead();

      setNotifications((previous) =>
        previous.map((notification) => ({
          ...notification,
          is_read: true,
        }))
      );
      toast.success("All notifications marked as read.");
    } catch (error) {
      console.log(error);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteNotification(id);

      setNotifications((previous) =>
        previous.filter(
          (notification) => notification.id !== id
        )
      );
      toast.success("Notification removed.");
    } catch (error) {
      console.log(error);
    }
  }

  async function handleAcceptInvitation(invitationId) {
  try {
    await acceptInvitation(invitationId);

    // Remove the notification after accepting
    setNotifications((previous) =>
      previous.filter(
        (notification) =>
          notification.invitation?.id !== invitationId
      )
    );
    toast.success("Invitation accepted.");
  } catch (error) {
    console.log(error);
  }
}

async function handleDeclineInvitation(invitationId) {
  try {
    await declineInvitation(invitationId);

    // Remove the notification after declining
    setNotifications((previous) =>
      previous.filter(
        (notification) =>
          notification.invitation?.id !== invitationId
      )
    );
    toast.success("Invitation declined.");
  } catch (error) {
    console.log(error);
  }
}

  function getRelativeTime(date) {
    const now = new Date();
    const created = new Date(date);

    const seconds = Math.floor(
      (now - created) / 1000
    );

    if (seconds < 60) return "Just now";

    const minutes = Math.floor(seconds / 60);

    if (minutes < 60) {
      return `${minutes} min${
        minutes > 1 ? "s" : ""
      } ago`;
    }

    const hours = Math.floor(minutes / 60);

    if (hours < 24) {
      return `${hours} hour${
        hours > 1 ? "s" : ""
      } ago`;
    }

    const days = Math.floor(hours / 24);

    if (days === 1) return "Yesterday";

    if (days < 7) {
      return `${days} days ago`;
    }

    return created.toLocaleDateString();
  }

  const unreadCount = notifications.filter(
    (notification) => !notification.is_read
  ).length;

    return (
    <PageContainer>
      <PageHeader title="Notifications" />

      <div className="max-w-4xl mx-auto mt-8">

        <div className="flex items-center justify-between mb-8">

          <div>

            <h2 className="font-display text-2xl font-semibold text-ink">
              Notifications
            </h2>

            <p className="text-muted mt-1">
              Stay updated with activity on your photos.
            </p>

          </div>

          {unreadCount > 0 && (

            <button
              onClick={handleMarkAllAsRead}
              className="
                flex
                items-center
                gap-2
                px-4
                py-2
                rounded-xl
                bg-primary
                text-white
                hover:opacity-90
                transition-all
                duration-300
              "
            >
              <CheckCheck size={18} />

              Mark all as read

            </button>

          )}

        </div>

{loading ? (

  <div
    className="
      bg-card
      border
      border-line
      rounded-xl
      py-18
      flex
      flex-col
      items-center
      justify-center
    "
  >

    <div
      className="
        h-10
        w-10
        rounded-full
        border-4
        border-line
        border-t-primary
        animate-spin
      "
    />

    <p className="mt-6 text-muted">
      Loading notifications...
    </p>

  </div>

) : notifications.length === 0 ? (

/*
{loading ? (

  <div className="space-y-4">

    {Array.from({ length: 6 }).map((_, i) => (

      <div
        key={i}
        className="
          flex
          items-center
          gap-5
          p-5
          rounded-xl
          border
          border-line
          bg-card
          animate-pulse
        "
      >
        

        <div className="w-14 h-14 rounded-full bg-muted/30 shrink-0" />

        

        <div className="flex-1">

          <div className="h-4 w-64 rounded bg-muted/30 mb-3" />

          <div className="h-3 w-24 rounded bg-muted/30" />

        </div>

        

        <div className="w-20 h-20 rounded-xl bg-muted/30 shrink-0" />

      </div>

    ))}

  </div>

) : notifications.length === 0 ? (
*/

          <div
            className="
              bg-card
              border
              border-line
              rounded-xl
              py-24
              text-center
            "
          >

            <div className="text-6xl mb-4">
              🔔
            </div>

            <h3 className="text-xl font-semibold text-ink">
              You're all caught up
            </h3>

            <p className="text-muted mt-2">
              New notifications will appear here.
            </p>

          </div>

        ) : (

          <div className="space-y-4">

            <AnimatePresence>

              {notifications.map((notification) => {
                const type =
                  notificationTypes[notification.type];

                const Icon = type.icon;
                const isAlbumInvite = notification.type === "album_invite";
                return (
                  <motion.div
                    key={notification.id}
                    layout
                    initial={{
                      opacity: 0,
                      y: 20,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      x: 80,
                    }}
                    transition={{
                      duration: 0.25,
                    }}
                                      >
                    <div
                      onClick={() => {
                        if (!notification.is_read) {
                          handleMarkAsRead(notification.id);
                        }
                      }}
                      className={`
                        group
                        relative
                        flex
                        items-center
                        gap-5
                        p-5
                        rounded-xl
                        border
                        transition-all
                        duration-300
                        cursor-pointer
                        hover:-translate-y-1
                        hover:shadow-lg
                        ${
                          notification.is_read
                            ? "border-line bg-card"
                            : "border-primary/20 bg-primary/5"
                        }
                      `}
                    >
                      {!notification.is_read && (
                        <motion.div
                          layout
                          className="
                            absolute
                            left-3
                            top-1/2
                            -translate-y-1/2
                            w-2.5
                            h-2.5
                            rounded-full
                            bg-primary
                          "
                        />
                      )}

                      <div className="shrink-0 ml-3">
                        <Avatar
                          url={notification.sender?.avatar_url}
                          username={notification.sender?.username}
                          size="w-14 h-14"
                        />
                      </div>

                      <div className="min-w-0 flex-1">

  <div className="flex items-center gap-2">
    <Icon size={18} className={type.color} />

    <p className="text-ink leading-relaxed">
      <span className="font-semibold">
        {notification.sender?.username ?? "Unknown User"}
      </span>{" "}
      {type.text}
    </p>
  </div>

  <p className="mt-2 text-sm text-muted">
    {getRelativeTime(notification.created_at)}
  </p>

  {isAlbumInvite && notification.invitation && (
  <div className="mt-3 rounded-xl border border-line p-3">

    <div className="flex items-center gap-3">

      {notification.invitation.album.cover_url && (
        <img
          src={notification.invitation.album.cover_url}
          alt=""
          className="w-12 h-12 rounded-lg object-cover"
        />
      )}

      <div>
        <p className="font-medium">
          {notification.invitation.album.title}
        </p>

        <p className="text-sm text-muted">
          Album invitation
        </p>
      </div>

    </div>

  </div>
)}

  {isAlbumInvite && (
    <div className="mt-4 flex gap-3">
      <button
        onClick={(e) => {
          e.stopPropagation();
          handleAcceptInvitation(notification.invitation.id);
        }}
        className="px-4 py-2 rounded-xl bg-primary text-white hover:opacity-90"
      >
        Accept
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          handleDeclineInvitation(notification.invitation.id);
        }}
        className="px-4 py-2 rounded-xl border border-line hover:bg-card"
      >
        Decline
      </button>
    </div>
  )}

</div>

                      {notification.photo && (
                        <img
                          src={notification.photo.img_url}
                          alt=""
                          className="
                            w-20
                            h-20
                            rounded-xl
                            object-cover
                            border
                            border-line
                            shrink-0
                          "
                        />
                      )}

                      <button
                        onClick={(event) => {
                          event.stopPropagation();
                          handleDelete(notification.id);
                        }}
                        className="
                          ml-2
                          p-2
                          rounded-xl
                          text-muted
                          hover:bg-red-50
                          hover:text-red-500
                          transition-all
                          opacity-0
                          group-hover:opacity-100
                        "
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>
                  </motion.div>
                );
              })}

            </AnimatePresence>

          </div>

        )}

      </div>

    </PageContainer>
  );
}

