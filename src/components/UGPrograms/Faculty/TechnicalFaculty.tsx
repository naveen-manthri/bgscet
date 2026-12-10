import "./Faculty.css";
import { useEffect, useState } from "react";

import TechnicalFacultyCards from "./TechnicalFacultyCards/TechnicalFacultyCards";
import FacultyProfile from "../../FacultyProfile/FacultyProfile";

import type { FacultyMember } from "../../../types/ugprograms";
import type { FacultyProfileData } from "../../FacultyProfile/types";

interface TechnicalFacultyProps {
  data: FacultyMember[];
  title?: string;
  profiles?: FacultyProfileData[];
}

const TechnicalFaculty = ({ data, title = "Technical Faculty", profiles }: TechnicalFacultyProps) => {
  const [selectedProfile, setSelectedProfile] = useState<FacultyProfileData | null>(null);

  useEffect(() => {
    if (!selectedProfile) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProfile(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProfile]);

  const openProfile = (faculty: FacultyMember) => {
    const profile = faculty.profileId
      ? profiles?.find((item) => item.id === faculty.profileId)
      : undefined;

    setSelectedProfile(profile ?? {
      name: faculty.name,
      designation: faculty.designation,
      image: faculty.image,
      imageAlt: faculty.name,
    });
  };

  return (
    <section className="department-faculty TechnicalFaculty">
      <TechnicalFacultyCards
        data={data}
        title={title}
        onProfileSelect={openProfile}
      />
      {selectedProfile && (
        <div
          className="faculty-profile-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProfile.name} profile`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProfile(null);
          }}
        >
          <button
            type="button"
            className="faculty-profile-modal__close"
            aria-label="Close faculty profile"
            onClick={() => setSelectedProfile(null)}
          >
            Close
          </button>
          <FacultyProfile faculty={selectedProfile} />
        </div>
      )}
    </section>
  );
};

export default TechnicalFaculty;