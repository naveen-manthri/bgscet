export interface FacultyAcademicProfiles {
  googleScholar?: string;
  scopus?: string;
  orcid?: string;
  linkedIn?: string;
}

export interface FacultyPatents {
  filed?: string[];
  granted?: string[];
}

export interface FacultyProfileData {
  id?: string;
  name: string;
  designation: string;
  image: string;
  imageAlt?: string;
  phone?: string;
  email?: string;
  joiningDate?: string;
  qualifications?: string[];
  experience?: string;
  teachingInterests?: string[];
  researchInterests?: string[];
  subjectsTaught?: string[];
  researchGuidance?: string[];
  patents?: FacultyPatents;
  profiles?: FacultyAcademicProfiles;
}

export interface FacultyProfileProps {
  faculty: FacultyProfileData;
}
