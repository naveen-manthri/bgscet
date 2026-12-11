import OptimizedImage from '../../../OptimizedImage/OptimizedImage'
import DepartmentSectionHeading from "../../../DepartmentSectionHeading/DepartmentSectionHeading";

import type { FacultyMember } from "../../../../types/ugprograms";

interface FacultyCardsProps {
  data: FacultyMember[];
  title: string;
  onProfileSelect?: (faculty: FacultyMember) => void;
}

const FacultyCards = ({ data, title, onProfileSelect }: FacultyCardsProps) => (
  <>
    <DepartmentSectionHeading title={title} className="department-section-heading--medium" />
    <div className="department-faculty__grid">
      {data.map((faculty) => (
        <article key={faculty.id} className="department-faculty__card flex flex-direction-column">
          <div className="department-faculty__image-wrapper image-hover-container"><OptimizedImage src={faculty.image} alt={faculty.name} className="department-faculty__image image-hover-scale" /></div>
          <div className="department-faculty__info">
            <h3 className="department-faculty__name">{faculty.name}</h3>
            <p className="department-faculty__designation">{faculty.designation}</p>
            {faculty.profileId && onProfileSelect && (
              <button type="button"  className="department-faculty__profile-button" onClick={() => onProfileSelect(faculty)} >
                Profile
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  </>
);

export default FacultyCards;
