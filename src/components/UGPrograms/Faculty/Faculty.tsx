import "./Faculty.css";
import { useEffect, useState } from "react";

import FacultyCards from "./FacultyCards/FacultyCards";
import FacultyProfile from "../../FacultyProfile/FacultyProfile";

import type { FacultyMember } from "../../../types/ugprograms";
import type { FacultyProfileData } from "../../FacultyProfile/types";

interface FacultyProps {
  data: FacultyMember[];
  title?: string;
  profiles?: FacultyProfileData[];
}

const Faculty = ({ data, title = "Faculty", profiles }: FacultyProps) => {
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
    if (!faculty.profileId) return;
    const profile = profiles?.find((item) => item.id === faculty.profileId);
    if (profile) setSelectedProfile(profile);
  };

  return (
    <section className="department-faculty mobile-margin-top mobile-padding">
      <FacultyCards data={data} title={title} onProfileSelect={profiles ? openProfile : undefined}  />
      {selectedProfile && (
        <div className="faculty-profile-modal"  role="dialog" aria-modal="true"  aria-label={`${selectedProfile.name} profile`} onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProfile(null);  }} >
          <button type="button" className="faculty-profile-modal__close" aria-label="Close faculty profile" onClick={() => setSelectedProfile(null)} >
            Close
          </button>
          <FacultyProfile faculty={selectedProfile} />
        </div>
      )}
    </section>
  );
};

export default Faculty;
