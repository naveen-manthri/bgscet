import drVaniV from "../../assets/images/csedepartment/cseFaculty/vani-cse.jpg";
import drRavikumarGK from "../../assets/images/csedepartment/cseFaculty/pricipal.jpg";
import type { FacultyProfileData } from "./types";

// The source brief did not include the referenced screenshots, so only verified
// identity information is populated here. Optional details can be added as they
// are confirmed from the original faculty records.
export const facultyProfiles: FacultyProfileData[] = [
  {
    name: "Dr. Vani V",
    designation: "Associate Professor",
    image: drVaniV,
    imageAlt: "Dr. Vani V",
  },
  {
    name: "Dr. Ravikumar GK",
    designation: "Professor",
    image: drRavikumarGK,
    imageAlt: "Dr. Ravikumar GK",
  },
];
