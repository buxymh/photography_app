import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/layout/PageHeader";
import ChallengeCard from "../components/challenges/ChallengeCard";

function Challenges() {
const challenges = [
  {
    number: 3,
    title: "Summer Vibes",
    description:
      "Capture the feeling of summer through vibrant colors, sunshine, vacations, beaches, festivals, refreshing drinks, or warm evening moments. Show what summer means to you.",
    status: "Coming Soon..",
    badge1: "Sun Chaser",
    badge2: "Golden Hour",
    badge3: "Summer Spirit",
  },
  {
    number: 2,
    title: "Photo of the Week",
    description:
      "Submit your best photograph of the week, regardless of category. Impress the community with creativity, composition, storytelling, and technical excellence.",
    status: "Starts Sep 12",
    badge1: "The Observer",
    badge2: "The Visionary",
    badge3: "The Creator",
  },
  {
    number: 1,
    title: "Theme Hunt",
    description:
      "Every edition introduces a secret theme revealed at launch. Find, interpret, and photograph the theme in your own unique way to stand out from the competition.",
    status: "Starts Sep 01",
    badge1: "Theme Hunter",
    badge2: "Creative Eye",
    badge3: "Sharp Focus",
  },
];

  return (
    <PageContainer>
      <PageHeader title="Challenges" />

      <p className="mt-2 mb-8 max-w-3xl text-muted leading-6">
        Participate in themed photography challenges, compete with the
        community, and earn unique titles by showcasing your creativity.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {challenges.map((challenge) => (
          <ChallengeCard
            key={challenge.number}
            number={challenge.number}
            title={challenge.title}
            description={challenge.description}
            status={challenge.status}
            badge1={challenge.badge1}
            badge2={challenge.badge2}
            badge3={challenge.badge3}
          />
        ))}
      </div>
    </PageContainer>
  );
}

export default Challenges;
