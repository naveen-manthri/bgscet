import "./Faculty.css";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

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
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selectedProfile) return;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProfile(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus({ preventScroll: true });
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
      {selectedProfile && createPortal(
        <div
          className="faculty-profile-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProfile.name} profile`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedProfile(null);
          }}
        >
          <button
            ref={closeButtonRef}
            type="button"
            className="faculty-profile-modal__close"
            aria-label="Close faculty profile"
            onClick={() => setSelectedProfile(null)}
          >
            <span>Close profile</span>
            <span aria-hidden="true">×</span>
          </button>
          <FacultyProfile faculty={selectedProfile} />
        </div>,
        document.body,
      )}
    </section>
  );
};

export default Faculty;
