import type { FacultyProfileData } from "../../../components/FacultyProfile/types";
import nithinImage from "../../../assets/images/mechanicalEngg/nithin-mech.jpg";
import channaImage from "../../../assets/images/mechanicalEngg/chennakeshava-mech.jpg";
import tejasImage from "../../../assets/images/mechanicalEngg/keshav-mech.jpg";

export const mechanicalFacultyProfiles: FacultyProfileData[] = [
  {
    id: "dr-nithin-h-s",
    name: "Dr. Nithin H S",
    designation: "Associate Professor & Head",
    image: nithinImage,
    imageAlt: "Dr. Nithin H S",
    email: "hodme@bgscet.ac.in",
    joiningDate: "10-10-2024",
    qualifications: ["PhD"],
    experience: "11 years",
    teachingInterests: [
      "Materials & Manufacturing Science",
      "Friction Stir",
      "High Temperature Materials",
    ],
    subjectsTaught: [
      "Materials Science",
      "Manufacturing process 1/2/3",
      "Project Management",
      "CAED",
      "Renewable Energy",
      "Introduction to Mechanical Engineering",
    ],
    profiles: {
      googleScholar: "Google: UewVbxoAAAAJ",
      orcid: "Google: UewVbxoAAAAJ",
      linkedIn: "Google: UewVbxoAAAAJ",
    },
  },
  {
    id: "dr-channa-keshava-naik-n",
    name: "Dr. Channa Keshava Naik N",
    designation: "Associate Professor",
    image: channaImage,
    imageAlt: "Dr. Channa Keshava Naik N",
    email: "channakeshava.mech@bgscet.ac.in",
    joiningDate: "06.09.2022",
    qualifications: ["PhD"],
    experience: "8 years",
    teachingInterests: [
      "Thermal Engineering",
      "Materials Science",
      "Design and Development",
    ],
    subjectsTaught: [
      "Engineering Thermodynamics",
      "Heat and Mass Transfer",
    ],
    profiles: {
      googleScholar: "pxkB9ScAAAAJ",
    },
  },
  {
    id: "mr-tejas-k-s",
    name: "Mr. Tejas K S",
    designation: "Associate Professor",
    image: tejasImage,
    imageAlt: "Mr. Tejas K S",
    email: "teja.mech@bgscet.ac.in",
    joiningDate: "10-07-2022",
    qualifications: ["M.Tech. Machine Design"],
    experience: "9 Years",
    teachingInterests: [
      "Machine Design",
      "Computer Aided Engineering",
      "PLC Management",
    ],
    subjectsTaught: [
      "CAED",
      "Workshop",
      "Strength of Materials",
      "Theory of Structures",
      "CAD CAM Machine Drawing",
    ],
  },
];

export default mechanicalFacultyProfiles;