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
    lg:sticky
    lg:top-8
    w-full
    lg:w-64
    bg-card
    border
    border-line
    rounded-xl
    p-3
    shadow-sm
  "
>
  <nav
    className="
      flex
      lg:flex-col
      gap-1
      overflow-x-auto
      lg:overflow-visible
      scrollbar-hide
    "
  >
    {sections.map((section) => (
      <button
        key={section.id}
        onClick={() => scrollToSection(section.id)}
        className={`
          shrink-0
          lg:w-full
          text-left
          px-4
          py-3
          rounded-xl
          text-sm
          whitespace-nowrap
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