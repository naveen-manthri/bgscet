import "./FacultyProfile.css";
import type { FacultyProfileProps } from "./types";

type Detail = { label: string; value?: string | string[] };

function hasValue(value?: string | string[]): value is string | string[] {
  return Array.isArray(value)
    ? value.some((item) => item.trim().length > 0)
    : Boolean(value?.trim());
}

function DetailList({ details }: { details: Detail[] }) {
  const availableDetails = details.filter((detail) => hasValue(detail.value));
  if (!availableDetails.length) return null;

  return (
    <dl className="faculty-profile__details">
      {availableDetails.map(({ label, value }) => (
        <div className="faculty-profile__detail" key={label}>
          <dt>{label}</dt>
          <dd>
            {Array.isArray(value) ? (
              <ul>
                {value.filter((item) => item.trim()).map((item) => <li key={item}>{item}</li>)}
              </ul>
            ) : value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function hasDetails(details: Detail[]) {
  return details.some((detail) => hasValue(detail.value));
}

function ProfileSection({ title, children, hasContent }: { title: string; children: React.ReactNode; hasContent: boolean }) {
  if (!hasContent) return null;
  return (
    <section className="faculty-profile__section" aria-label={title}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function ProfileLink({ label, value, kind }: { label: string; value?: string; kind: "googleScholar" | "scopus" | "orcid" | "linkedIn" }) {
  if (!hasValue(value)) return null;
  const normalized = value.trim();
  const href = /^https?:\/\//i.test(normalized)
    ? normalized
    : kind === "googleScholar"
      ? `https://scholar.google.com/citations?user=${encodeURIComponent(normalized)}`
      : kind === "scopus"
        ? `https://www.scopus.com/authid/detail.uri?authorId=${encodeURIComponent(normalized)}`
        : kind === "orcid"
          ? `https://orcid.org/${normalized.replace(/^orcid\.org\//i, "")}`
          : `https://www.linkedin.com/in/${normalized.replace(/^@/, "")}`;
  return <a href={href} target="_blank" rel="noreferrer" aria-label={`${label}: ${normalized}`}>{normalized}</a>;
}

export default function FacultyProfile({ faculty }: FacultyProfileProps) {
  const contactDetails: Detail[] = [
    { label: "Phone", value: faculty.phone },
    { label: "Email", value: faculty.email },
    { label: "Joining date", value: faculty.joiningDate },
  ];
  const academicDetails: Detail[] = [
    { label: "Educational qualifications", value: faculty.qualifications },
    { label: "Experience", value: faculty.experience },
  ];
  const interestDetails: Detail[] = [
    { label: "Teaching interests", value: faculty.teachingInterests },
    { label: "Research interests", value: faculty.researchInterests },
  ];
  const patentDetails: Detail[] = [
    { label: "Filed", value: faculty.patents?.filed },
    { label: "Granted", value: faculty.patents?.granted },
  ];
  const profiles = faculty.profiles;
  const hasProfiles = [profiles?.googleScholar, profiles?.scopus, profiles?.orcid, profiles?.linkedIn].some(hasValue);

  return (
    <article className="faculty-profile">
      <header className="faculty-profile__identity">
        <img src={faculty.image} alt={faculty.imageAlt || faculty.name} />
        <h1>{faculty.name}</h1>
        <p>{faculty.designation}</p>
      </header>

      <div className="faculty-profile__information">
        <ProfileSection title="Contact Information" hasContent={hasDetails(contactDetails)}><DetailList details={contactDetails} /></ProfileSection>
        <ProfileSection title="Academic Information" hasContent={hasDetails(academicDetails)}><DetailList details={academicDetails} /></ProfileSection>
        <ProfileSection title="Areas of Interest" hasContent={hasDetails(interestDetails)}><DetailList details={interestDetails} /></ProfileSection>
        <ProfileSection title="Subjects Taught" hasContent={hasDetails([{ label: "Subjects", value: faculty.subjectsTaught }])}><DetailList details={[{ label: "Subjects", value: faculty.subjectsTaught }]} /></ProfileSection>
        <ProfileSection title="Research and Guidance" hasContent={hasDetails([{ label: "Areas of research interest & guidance", value: faculty.researchGuidance }])}><DetailList details={[{ label: "Areas of research interest & guidance", value: faculty.researchGuidance }]} /></ProfileSection>
        <ProfileSection title="Patents" hasContent={hasDetails(patentDetails)}><DetailList details={patentDetails} /></ProfileSection>
        {hasProfiles && (
          <ProfileSection title="Academic Profiles" hasContent={hasProfiles}>
            <nav className="faculty-profile__links" aria-label={`${faculty.name} academic profiles`}>
              <ProfileLink label="Google Scholar" kind="googleScholar" value={profiles?.googleScholar} />
              <ProfileLink label="Scopus" kind="scopus" value={profiles?.scopus} />
              <ProfileLink label="ORCID" kind="orcid" value={profiles?.orcid} />
              <ProfileLink label="LinkedIn" kind="linkedIn" value={profiles?.linkedIn} />
            </nav>
          </ProfileSection>
        )}
      </div>
    </article>
  );
}
