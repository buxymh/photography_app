import AccountSection from "./sections/AccountSection";
import ProfileSection from "./sections/ProfileSection";
import PhotographySection from "./sections/PhotographySection";
import AppearanceSection from "./sections/AppearanceSection";
import PrivacySection from "./sections/PrivacySection";
import NotificationsSection from "./sections/NotificationsSection";
import StorageSection from "./sections/StorageSection";
import DangerZoneSection from "./sections/DangerZoneSection";

export default function SettingsContent({
  user,
  setUser,
  categories,
  storage,
}) {
  return (
    <div className="flex-1 space-y-8">

      <AccountSection
        user={user}
        setUser={setUser}
      />

      <ProfileSection
        user={user}
        setUser={setUser}
      />

      <PhotographySection
        user={user}
        setUser={setUser}
        categories={categories}
      />

      <AppearanceSection />

      <PrivacySection
        user={user}
        setUser={setUser}
      />

      <NotificationsSection
        user={user}
        setUser={setUser}
      />

      <StorageSection
        storage={storage}
      />

      <DangerZoneSection 
         user={user}
      />

    </div>
  );
}