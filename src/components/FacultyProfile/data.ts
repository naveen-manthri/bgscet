import drVaniV from "../../assets/images/csedepartment/cseFaculty/vani-cse.jpg";
import drRavikumarGK from "../../assets/images/csedepartment/cseFaculty/pricipal.jpg";
import type { FacultyProfileData } from "./types";

export const facultyProfiles: FacultyProfileData[] = [
  {
    name: "Dr. Vani V",
    designation: "Associate Professor",
    image: drVaniV,
    imageAlt: "Dr. Vani V",
    profiles: {
      googleScholar: "jeMx9GEAAAAJ",
      orcid: "0000-0003-2523-3348",
      linkedIn: "vani-srikanth-b6184b22",
    },
  },
  {
    name: "Dr. Ravikumar GK",
    designation: "Professor",
    image: drRavikumarGK,
    imageAlt: "Dr. Ravikumar GK",
    profiles: {
      googleScholar: "RgtAE_8AAAAJ",
      scopus: "57192559354",
      orcid: "0000-0002-3066-6431",
    },
  },
];
