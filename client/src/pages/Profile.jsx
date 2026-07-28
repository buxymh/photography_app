/*
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getUserProfile } from '../api/users.api';
import PhotoDetail from '../components/photo/PhotoDetails';
import AlbumDetail from '../components/photo/AlbumDetail';
import { getLikedPhotosByUserId } from '../api/likes.api';
import ProfileHeader from "../components/profile/ProfileHeader";
import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/layout/PageHeader";
import ProfileTabs from "../components/profile/ProfileTabs";
import ProfileContent from "../components/profile/ProfileContent";
import { Plus } from "lucide-react";
import CreateAlbumModal from "../components/album/CreateAlbumModal";

const TEMP_USER_ID = 'housses_id';

function Profile() {
  const { userId } = useParams();
  const isOwnProfile = userId === TEMP_USER_ID;
  const [profile, setProfile] = useState(null);
  const [activeTab, setActiveTab] = useState('photos');
  const [selectedPhotoId, setSelectedPhotoId] = useState(null);
  const [selectedAlbumId, setSelectedAlbumId] = useState(null);
  const [favoritePhotos, setFavoritePhotos] = useState([]);
  const [showCreateAlbum, setShowCreateAlbum] = useState(false);
  
  useEffect(() => {
    getUserProfile(userId)
      .then((response) => setProfile(response.data))
      .catch((error) => console.log(error));
  }, [userId]);

  useEffect(() => {
  if (activeTab === 'favorites') {
    getLikedPhotosByUserId(userId)
      .then((response) => setFavoritePhotos(response.data))
      .catch((error) => console.log(error));
  }
}, [activeTab, userId]);

  if (!profile) {
  return (
    <PageContainer>
      <PageHeader title="Profile" />
      <p className="text-muted">Loading profile...</p>
    </PageContainer>
  );
}

  const photosWithUser = profile.photos.map((photo) => ({
    ...photo,
    users: { id: profile.id, username: profile.username, avatar_url: profile.avatar_url },
  }));

  console.log(profile.photos);
console.log(photosWithUser);

  const tabs = ['photos', 'favorites', ...(isOwnProfile ? ['albums', 'upload'] : ['albums'])];

  return (
    <PageContainer>
      <PageHeader title="Profile" />

<ProfileHeader
  profile={profile}
  isOwnProfile={isOwnProfile}
/>

<ProfileTabs
  tabs={tabs}
  activeTab={activeTab}
  onChange={setActiveTab}
  rightContent={
    isOwnProfile &&
    activeTab === "albums" && (
      <button
  onClick={() => setShowCreateAlbum(true)}
        className="
          flex
          items-center
          gap-2
          px-3
          py-2
          rounded-xl
          bg-primary
          text-white
          hover:bg-primary-hover
          transition-all
          shadow-sm
        "
      >
        <Plus size={18} />

        New Album
      </button>
    )
  }
/>

      <div className="pb-10">
        <ProfileContent
    activeTab={activeTab}
    photos={photosWithUser}
    albums={profile.albums}
    favorites={favoritePhotos}
    selectedPhoto={setSelectedPhotoId}
    selectedAlbum={setSelectedAlbumId}
    onUploadSuccess={() => {
        setActiveTab("photos");

        getUserProfile(userId).then((response) =>
            setProfile(response.data)
        );
    }}
/>
      </div>

      {selectedPhotoId && (
        <PhotoDetail photoId={selectedPhotoId} onClose={() => setSelectedPhotoId(null)} />
      )}

      {selectedAlbumId && (
        <AlbumDetail
          albumId={selectedAlbumId}
          onClose={() => setSelectedAlbumId(null)}
          onDeleted={() => {
  getUserProfile(userId)
    .then((response) => setProfile(response.data));
}}
        />
        
      )}

      <CreateAlbumModal
  open={showCreateAlbum}
  onClose={() => setShowCreateAlbum(false)}
/>
    </PageContainer>
  );
}

export default Profile;
*/

import { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { Plus } from "lucide-react";

import { getUserProfile, getAllUsers } from "../api/users.api";
import { getLikedPhotosByUserId } from "../api/likes.api";

import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/layout/PageHeader";
import ProfileHeader from "../components/profile/ProfileHeader";
import ProfileTabs from "../components/profile/ProfileTabs";
import ProfileContent from "../components/profile/ProfileContent";
import { Shield } from "lucide-react";
import PhotoDetail from "../components/photo/PhotoDetails";
import AlbumDetail from "../components/photo/AlbumDetail";
import CreateAlbumModal from "../components/album/CreateAlbumModal";
import { useLocation } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
import EmptyState from "../components/layout/EmptyState";
import ErrorState from "../components/layout/ErrorState";
import { useAuth } from "../context/AuthContext";

//const TEMP_USER_ID = "housses_id";

function Profile() {
  const { userId } = useParams();
  const { user: currentUser } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const isOwnProfile = currentUser && userId === currentUser.id;

  const [users, setUsers] = useState([]);
  const [profile, setProfile] = useState(null);

  const [selectedPhotoId, setSelectedPhotoId] = useState(null);
  const [selectedAlbumId, setSelectedAlbumId] = useState(null);
  const [profileError, setProfileError] = useState(false);
  const [favoritePhotos, setFavoritePhotos] = useState([]);
  const [showCreateAlbum, setShowCreateAlbum] = useState(false);

  const location = useLocation();
  const [profileNotFound, setProfileNotFound] = useState(false);
  // URL is now the source of truth
  const activeTab =
    searchParams.get("tab") ||
    location.state?.defaultTab ||
    "photos";

  function changeTab(tab) {
    setSearchParams({ tab });
  }

useEffect(() => {
  if (!currentUser) return;

  getAllUsers()
    .then((response) => {
      const filtered = response.data.filter(
        (user) =>
          !user.deleted_at &&
          user.id !== currentUser.id
      );

      setUsers(filtered);
    })
    .catch(console.error);
}, [currentUser]);

const loadProfile = useCallback(() => {
  getUserProfile(userId)
    .then((response) => {
      setProfile(response.data);
      setProfileError(false);
      setProfileNotFound(false);
    })
    .catch((error) => {
      if (error.response?.status === 404) {
        setProfileNotFound(true);
        setProfileError(false);
      } else {
        setProfileError(true);
        setProfileNotFound(false);
      }
    });
}, [userId]);

function handleRetry() {
  setProfile(null);
  setProfileError(false);
  setProfileNotFound(false);

  loadProfile();
}

//hna tani app tkhdm bsh kyn error lint hadi mochkila
  useEffect(() => {
      setProfile(null);
  setProfileNotFound(false);
    loadProfile();
  }, [loadProfile]);

  useEffect(() => {
    if (activeTab !== "favorites") return;

    getLikedPhotosByUserId(userId)
      .then((response) =>
        setFavoritePhotos(response.data)
      )
      .catch(console.error);
  }, [activeTab, userId]);

if (profileError) {
  return (
    <PageContainer>
      <PageHeader title="Profile" />

      <ErrorState
        title="Couldn't load profile"
        description="Please check your connection and try again."
        onRetry={handleRetry}
      />
    </PageContainer>
  );
}

if (profileNotFound) {
  return (
    <PageContainer>
      <PageHeader title="Profile" />

      <EmptyState
        title="Profile not found"
        description="This user doesn't exist or may have been removed."
      />
    </PageContainer>
  );
}
if (!profile) {
  return (
    <PageContainer>
      <PageHeader title="Profile" />

      {/* Profile Header */}

      <div
        className="
          mt-3
          rounded-2xl
          border
          border-line
          bg-card
          pt-15
          pb-11
          pl-22
          pr-42
          animate-pulse
        "
      >
        <div className="flex gap-10 items-center">

          <div className="w-48 h-48 rounded-full bg-line mb-12" />

          <div className="flex-1 space-y-6">

            <div className="h-9 w-70 rounded-xl bg-line" />

            <div className="h-5 w-40 rounded bg-line" />

            <div className="h-4 w-32 rounded bg-line" />

            <div className="space-y-2 pt-4">
              <div className="h-4 w-30 rounded bg-line" />
              <div className="h-4 w-20 rounded bg-line" />
            </div>

          </div>

          <div className="space-y-8">
            <div className="h-14 w-44 rounded-2xl bg-surface" />
            <div className="h-14 w-44 rounded-2xl bg-surface" />
            <div className="h-14 w-44 rounded-2xl bg-surface" />
          </div>

        </div>
      </div>

      {/* Tabs */}

      <div className="flex gap-10 mt-5 animate-pulse">
        <div className="h-11 w-24 rounded-full bg-line" />
        <div className="h-11 w-24 rounded-full bg-line" />
        <div className="h-11 w-24 rounded-full bg-line" />
      </div>

      {/* Photos */}

      <div className="grid grid-cols-4 gap-6 mt-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="
              h-125
              rounded-3xl
              border
              border-line
              bg-card
              overflow-hidden
              animate-pulse
            "
          >
            <div className="aspect-[4/5] bg-line" />

            <div className="p-4 space-y-3">
              <div className="h-4 w-2/3 rounded bg-line" />
              <div className="h-4 w-full rounded bg-line" />
              <div className="h-4 w-1/2 rounded bg-line" />
            </div>
          </div>
        ))}
      </div>
    </PageContainer>
  );
}

if (
  profile.is_private &&
  profile.can_view_profile === false
) {
  return (
    <PageContainer>
      <PageHeader title="Profile" />

      <ProfileHeader
        profile={profile}
        isOwnProfile={false}
      />

      <div
        className="
          mt-6
          rounded-3xl
          border
          border-line
          bg-card
          py-24
          text-center
        "
      >
<Shield
  size={56}
  strokeWidth={1.6}
  className="mx-auto text-muted mb-5"
/>

        <h2 className="text-2xl font-semibold text-ink">
          This profile is private
        </h2>
      </div>
    </PageContainer>
  );
}

  const photosWithUser = profile.photos.map((photo) => ({
    ...photo,
    users: {
      id: profile.id,
      username: profile.username,
      avatar_url: profile.avatar_url,
    },
  }));

  const tabs = [
    "photos",
    "favorites",
    ...(isOwnProfile
      ? ["albums", "upload"]
      : ["albums"]),
  ];

  return (
    <PageContainer>
      <PageHeader title="Profile" />

      <ProfileHeader
        profile={profile}
        isOwnProfile={isOwnProfile}
      />

      <ProfileTabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={changeTab}
        rightContent={
          isOwnProfile &&
          activeTab === "albums" && (
            <button
              onClick={() => setShowCreateAlbum(true)}
              className="
                flex
                items-center
                gap-2
                px-3
                py-2
                rounded-xl
                bg-primary
                text-white
                hover:bg-primary-hover
                transition-all
                shadow-sm
              "
            >
              <Plus size={18} />
              New Album
            </button>
          )
        }
      />

      <div className="pb-10">
        <ProfileContent
          activeTab={activeTab}
          photos={photosWithUser}
          albums={profile.albums}
          favorites={favoritePhotos}
          selectedPhoto={setSelectedPhotoId}
          selectedAlbum={setSelectedAlbumId}
          onUploadSuccess={() => {
            changeTab("photos");

            loadProfile();
          }}
        />
      </div>

      {selectedPhotoId && (
        <PhotoDetail
          photoId={selectedPhotoId}
          onClose={() => setSelectedPhotoId(null)}
        />
      )}

      {selectedAlbumId && (
        <AlbumDetail
          albumId={selectedAlbumId}
          onClose={() => setSelectedAlbumId(null)}
          onDeleted={() => {
            loadProfile();
          }}
        />
      )}

      <CreateAlbumModal
  open={showCreateAlbum}
  onClose={() => setShowCreateAlbum(false)}
  users={users}
  ownerId={currentUser?.id}
  onCreated={() => {
    loadProfile();
  }}
/>
    </PageContainer>
  );
}

export default Profile;