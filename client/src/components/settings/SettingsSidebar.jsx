const sections = [
  { id: "account", label: "Account" },
  { id: "profile", label: "Profile" },
  { id: "photography", label: "Photography" },
  { id: "appearance", label: "Appearance" },
  { id: "privacy", label: "Privacy" },
  { id: "notifications", label: "Notifications" },
  { id: "storage", label: "Storage" },
  { id: "danger-zone", label: "Danger Zone" },
];

export default function SettingsSidebar({
  activeSection,
  setActiveSection,
}) {

  function scrollToSection(id) {
      console.log("clicked:", id);
    setActiveSection(id);
    console.log(activeSection);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <aside
      className="
        sticky
        top-8
        w-64
        bg-card
        border
        border-line
        rounded-2xl
        p-3
        shadow-sm
      "
    >
      <nav className="space-y-1">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => {
  console.log(section.id);
  scrollToSection(section.id);
}}
            className={`
              w-full
              text-left
              px-4
              py-3
              rounded-2xl
              text-sm
              transition-all
              ${
                activeSection === section.id
                  ? "bg-primary-light text-primary font-medium"
                  : "text-muted hover:bg-primary-light hover:text-primary"
              }
            `}
          >
            {section.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}