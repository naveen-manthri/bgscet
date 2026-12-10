import type { FacultyProfileData } from "../../../components/FacultyProfile/types";
import ambhika from "../../../assets/images/Physicsdepartment/ambhika-phy.jpg";

export const physicsFacultyProfiles: FacultyProfileData[] = [
  {
    id: "dr-ambika-a-v",
    name: "Dr. Ambika A V",
    designation: "Assistant Professor & HOD",
    image: ambhika,
    imageAlt: "Dr. Ambika A V",
    email: "hod.phy@bgscet.ac.in",
    joiningDate: "03-01-2024",
    qualifications: ["PhD"],
    experience: "5.5 years",
    teachingInterests: ["Nanomaterials", "Liquid Crystal"],
    subjectsTaught: ["Applied Physics"],
  },
];

export default physicsFacultyProfiles;
