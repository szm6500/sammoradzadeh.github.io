import profile from "../data/profile.json";
import publications from "../data/publications.json";
import copy from "../data/copy.json";
import RichText from "../components/RichText";
import ProfileHeader from "../components/ProfileHeader";
import Sidebar from "../components/Sidebar";
import VennDiagram from "../components/VennDiagram";
import ExperienceGrid from "../components/ExperienceGrid";
import PublicationList from "../components/PublicationList";
import SectionHeading from "../components/SectionHeading";
import { tabPath } from "../utils/routes";

const selectedPublications = publications
  .filter((item) => item.selected)
  .sort((a, b) => b.year - a.year);

export default function Home({ active, pulseId, onCitation }) {
  return (
    <>
      <ProfileHeader active={active} />
      <div className="intro">
        <h2>
          {profile.home.heading[0]}
          {profile.home.heading[1] && (
            <>
              {" "}
              <span className="intro-title-plus" aria-hidden="true">
                +
              </span>{" "}
              <span>{profile.home.heading[1]}</span>
            </>
          )}
        </h2>
        <div className="intro-copy">
          {profile.home.bio.map((paragraph) => (
            <p key={paragraph.map((segment) => segment.text).join("")}>
              <RichText segments={paragraph} />
            </p>
          ))}
        </div>
      </div>
      <VennDiagram />
      <Sidebar mobile />
      <ExperienceGrid pulseId={pulseId} />
      <section
        className="publications-section"
        aria-labelledby="selected-pubs-title"
      >
        <SectionHeading
          id="selected-pubs-title"
          title={copy.selectedPublications.title}
          href={tabPath("publications")}
          link={copy.selectedPublications.link}
        />
        <PublicationList
          publications={selectedPublications}
          pulseId={pulseId}
          onCitation={onCitation}
        />
      </section>
    </>
  );
}
