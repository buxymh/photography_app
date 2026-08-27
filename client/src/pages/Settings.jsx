import { useEffect, useState } from "react";

import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/layout/PageHeader";

import SettingsSidebar from "../components/settings/SettingsSidebar";
import SettingsContent from "../components/settings/SettingsContent";
import { lenis } from "../lib/lenis";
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

useEffect(() => {
  if (!user) return;

  const timeout = setTimeout(() => {
    lenis.resize();
  }, 50);

  return () => clearTimeout(timeout);
}, [user]);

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

<div className="mt-6 flex flex-col lg:flex-row gap-6 lg:gap-10 items-start">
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