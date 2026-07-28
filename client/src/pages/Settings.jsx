/*
import { useEffect, useState } from 'react';
import { getUserById, updateUser, updateEmail, uploadAvatar, getUserStorageUsage, deactivateUser } from '../api/users.api';
import { getAllCategories } from '../api/categories.api';
import Avatar from '../components/common/Avatar';

const currentUser.id = 'housses_id';

function Settings() {
  const [user, setUser] = useState(null);
  const [categories, setCategories] = useState([]);
  const [storageBytes, setStorageBytes] = useState(0);

  useEffect(() => {
    getUserById(currentUser.id).then((response) => setUser(response.data)).catch(console.log);
    getAllCategories().then((response) => setCategories(response.data)).catch(console.log);
    getUserStorageUsage(currentUser.id).then((response) => setStorageBytes(response.data.total_bytes)).catch(console.log);
  }, []);

  if (!user) return null;

  return (
    <div className="max-w-2xl px-10 py-6 flex flex-col gap-10">
      <h1 className="text-2xl font-bold">Settings</h1>
      <ProfileSection user={user} setUser={setUser} />
      <PhotographyPreferencesSection user={user} setUser={setUser} categories={categories} />
      <AccountSecuritySection user={user} setUser={setUser} />
      <AppearanceSection />
      <PrivacySection user={user} setUser={setUser} />
      <NotificationsSection user={user} setUser={setUser} />
      <StorageSection storageBytes={storageBytes} />
      <DangerZoneSection />
    </div>
  );
}

function ProfileSection({ user, setUser }) {
  const [username, setUsername] = useState(user.username);
  const [displayName, setDisplayName] = useState(user.display_name || '');
  const [bio, setBio] = useState(user.bio || '');
  const [city, setCity] = useState(user.city || '');
  const [country, setCountry] = useState(user.country || '');
  const [avatarFile, setAvatarFile] = useState(null);
  const [error, setError] = useState('');

  const handleSave = () => {
    setError('');
    const save = () =>
      updateUser(currentUser.id, { username, display_name: displayName, bio, city, country })
        .then((res) => setUser(res.data))
        .catch((err) => {
          if (err.response?.status === 409) setError('username already taken');
          else setError('error saving profile');
        });

    if (avatarFile) {
      const formData = new FormData();
      formData.append('image', avatarFile);
      uploadAvatar(currentUser.id, formData)
        .then((res) => setUser(res.data))
        .then(save)
        .catch(() => setError('error uploading avatar'));
    } else {
      save();
    }
  };

  return (
    <section className="border-b border-gray-200 pb-8">
      <h2 className="text-lg font-semibold mb-4">Profile</h2>

      <div className="flex items-center gap-4 mb-4">
        <Avatar url={avatarFile ? URL.createObjectURL(avatarFile) : user.avatar_url} username={user.username} size="w-16 h-16" />
        <label className="text-sm text-blue-600 cursor-pointer">
          Change avatar
          <input type="file" accept="image/*" className="hidden" onChange={(e) => setAvatarFile(e.target.files[0])} />
        </label>
      </div>

      <div className="flex flex-col gap-3">
        <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" className="border rounded px-3 py-2 text-sm" />
        <input value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="Display name" className="border rounded px-3 py-2 text-sm" />
        <textarea value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Bio" rows={3} className="border rounded px-3 py-2 text-sm" />
        <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" className="border rounded px-3 py-2 text-sm" />
        <input value={country} onChange={(e) => setCountry(e.target.value)} placeholder="Country" className="border rounded px-3 py-2 text-sm" />
      </div>

      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
      <button onClick={handleSave} className="mt-3 bg-blue-600 text-white px-4 py-2 rounded text-sm">Save</button>
    </section>
  );
}

function PhotographyPreferencesSection({ user, setUser, categories }) {
  const [defaultCategoryId, setDefaultCategoryId] = useState(user.default_category_id || '');
  const [defaultVisibility, setDefaultVisibility] = useState(user.default_visibility);
  const [autoExtractExif, setAutoExtractExif] = useState(user.auto_extract_exif);

  const handleSave = () => {
    updateUser(currentUser.id, {
      default_category_id: defaultCategoryId || null,
      default_visibility: defaultVisibility,
      auto_extract_exif: autoExtractExif,
    }).then((res) => setUser(res.data)).catch(console.log);
  };

  return (
    <section className="border-b border-gray-200 pb-8">
      <h2 className="text-lg font-semibold mb-4">Photography preferences</h2>

      <div className="flex flex-col gap-3">
        <select value={defaultCategoryId} onChange={(e) => setDefaultCategoryId(e.target.value)} className="border rounded px-3 py-2 text-sm">
          <option value="">No default category</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>

        <select value={defaultVisibility} onChange={(e) => setDefaultVisibility(e.target.value)} className="border rounded px-3 py-2 text-sm">
          <option value="public">Public</option>
          <option value="private">Private</option>
        </select>

        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={autoExtractExif} onChange={(e) => setAutoExtractExif(e.target.checked)} />
          Automatically read EXIF data on upload
        </label>
      </div>

      <button onClick={handleSave} className="mt-3 bg-blue-600 text-white px-4 py-2 rounded text-sm">Save</button>
    </section>
  );
}

function AccountSecuritySection({ user, setUser }) {
  const [email, setEmail] = useState(user.email);
  const [error, setError] = useState('');

  const handleSave = () => {
    setError('');
    updateEmail(currentUser.id, { email })
      .then((res) => setUser(res.data))
      .catch((err) => {
        if (err.response?.status === 409) setError('email already in use');
        else setError('error updating email');
      });
  };

  return (
    <section className="border-b border-gray-200 pb-8">
      <h2 className="text-lg font-semibold mb-4">Account & Security</h2>
      <input value={email} onChange={(e) => setEmail(e.target.value)} className="border rounded px-3 py-2 text-sm w-full" />
      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
      <button onClick={handleSave} className="mt-3 bg-blue-600 text-white px-4 py-2 rounded text-sm">Save</button>
      <p className="text-xs text-gray-400 mt-3">Password and two-factor authentication will be available once account login is built.</p>
    </section>
  );
}

function AppearanceSection() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [accentColor, setAccentColor] = useState(localStorage.getItem('accentColor') || 'blue');
  const [fontSize, setFontSize] = useState(localStorage.getItem('fontSize') || 'medium');

  const handleSave = () => {
    localStorage.setItem('theme', theme);
    localStorage.setItem('accentColor', accentColor);
    localStorage.setItem('fontSize', fontSize);
  };

  return (
    <section className="border-b border-gray-200 pb-8">
      <h2 className="text-lg font-semibold mb-4">Appearance</h2>
      <div className="flex flex-col gap-3">
        <select value={theme} onChange={(e) => setTheme(e.target.value)} className="border rounded px-3 py-2 text-sm">
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
        <select value={accentColor} onChange={(e) => setAccentColor(e.target.value)} className="border rounded px-3 py-2 text-sm">
          <option value="blue">Blue</option>
          <option value="green">Green</option>
          <option value="purple">Purple</option>
        </select>
        <select value={fontSize} onChange={(e) => setFontSize(e.target.value)} className="border rounded px-3 py-2 text-sm">
          <option value="small">Small</option>
          <option value="medium">Medium</option>
          <option value="large">Large</option>
        </select>
      </div>
      <button onClick={handleSave} className="mt-3 bg-blue-600 text-white px-4 py-2 rounded text-sm">Save</button>
      <p className="text-xs text-gray-400 mt-3">These preferences aren't applied to the interface yet — saved for later.</p>
    </section>
  );
}

function PrivacySection({ user, setUser }) {
  const [isPrivate, setIsPrivate] = useState(user.is_private);
  const [showExifData, setShowExifData] = useState(user.show_exif_data);

  const handleSave = () => {
    updateUser(currentUser.id, { is_private: isPrivate, show_exif_data: showExifData })
      .then((res) => setUser(res.data)).catch(console.log);
  };

  return (
    <section className="border-b border-gray-200 pb-8">
      <h2 className="text-lg font-semibold mb-4">Privacy</h2>
      <div className="flex flex-col gap-3">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={isPrivate} onChange={(e) => setIsPrivate(e.target.checked)} />
          Private profile
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={showExifData} onChange={(e) => setShowExifData(e.target.checked)} />
          Show EXIF data on my photos publicly
        </label>
      </div>
      <button onClick={handleSave} className="mt-3 bg-blue-600 text-white px-4 py-2 rounded text-sm">Save</button>
    </section>
  );
}

function NotificationsSection({ user, setUser }) {
  const [notifyOnLike, setNotifyOnLike] = useState(user.notify_on_like);
  const [notifyOnComment, setNotifyOnComment] = useState(user.notify_on_comment);

  const handleSave = () => {
    updateUser(currentUser.id, { notify_on_like: notifyOnLike, notify_on_comment: notifyOnComment })
      .then((res) => setUser(res.data)).catch(console.log);
  };

  return (
    <section className="border-b border-gray-200 pb-8">
      <h2 className="text-lg font-semibold mb-4">Notifications</h2>
      <div className="flex flex-col gap-3">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={notifyOnLike} onChange={(e) => setNotifyOnLike(e.target.checked)} />
          Notify me when someone likes my photo
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={notifyOnComment} onChange={(e) => setNotifyOnComment(e.target.checked)} />
          Notify me when someone comments on my photo
        </label>
      </div>
      <button onClick={handleSave} className="mt-3 bg-blue-600 text-white px-4 py-2 rounded text-sm">Save</button>
    </section>
  );
}

function StorageSection({ storageBytes }) {
  const mb = (storageBytes / (1024 * 1024)).toFixed(2);

  return (
    <section className="border-b border-gray-200 pb-8">
      <h2 className="text-lg font-semibold mb-4">Storage</h2>
      <p className="text-sm text-gray-600">{mb} MB used</p>
    </section>
  );
}

function DangerZoneSection() {
  const handleDeleteAccount = () => {
    if (!window.confirm('Deactivate your account? This is reversible for 30 days.')) return;
    deactivateUser(currentUser.id).then(() => alert('Account deactivated')).catch(console.log);
  };

  return (
    <section>
      <h2 className="text-lg font-semibold mb-4 text-red-600">Danger zone</h2>
      <button onClick={handleDeleteAccount} className="border border-red-500 text-red-600 px-4 py-2 rounded text-sm">
        Delete account
      </button>
    </section>
  );
}

export default Settings;
*/

import { useEffect, useState } from "react";

import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/layout/PageHeader";

import SettingsSidebar from "../components/settings/SettingsSidebar";
import SettingsContent from "../components/settings/SettingsContent";

import {
  getUserById,
  getUserStorageUsage,
} from "../api/users.api";

import { getAllCategories } from "../api/categories.api";
import { useAuth } from "../context/AuthContext";

//const currentUser.id = "housses_id";

export default function Settings() {
  const [user, setUser] = useState(null);
  const [categories, setCategories] = useState([]);
  const [storage, setStorage] = useState(null);
  const [activeSection, setActiveSection] = useState("account");
  const { user: currentUser } = useAuth();


useEffect(() => {
  if (!user || !storage) return;

  const sections = document.querySelectorAll(
    "[data-settings-section]"
  );

  if (!sections.length) return;

  function onScroll() {

      if (
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 5
  ) {
    setActiveSection("danger-zone");
    return;
  }

    let current = sections[0].id;

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();

      if (rect.top <= 120) {
        current = section.id;
      }
    });

    setActiveSection(current);
  }

  window.addEventListener("scroll", onScroll);

  onScroll();

  return () => {
    window.removeEventListener("scroll", onScroll);
  };
}, [user, storage]);

useEffect(() => {
  if (!currentUser) return;

  getUserById(currentUser.id)
    .then((res) => setUser(res.data))
    .catch(console.error);

  getAllCategories()
    .then((res) => setCategories(res.data))
    .catch(console.error);

  getUserStorageUsage(currentUser.id)
    .then((res) => setStorage(res.data))
    .catch(console.error);

}, [currentUser]);

  if (!user || !storage) {
  return (
    <PageContainer>
      <PageHeader title="Settings" />

      <div className="flex flex-col items-center justify-center py-32">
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

        <p className="mt-6 text-muted text-sm">
          Loading your settings...
        </p>
      </div>
    </PageContainer>
  );
}

  return (
    <PageContainer>
      <PageHeader title="Settings" />

      <div className="mt-6 flex gap-10 items-start">
        <SettingsSidebar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        />

        <SettingsContent
          user={user}
          setUser={setUser}
          categories={categories}
          storage={storage}
        />
      </div>
    </PageContainer>
  );
}