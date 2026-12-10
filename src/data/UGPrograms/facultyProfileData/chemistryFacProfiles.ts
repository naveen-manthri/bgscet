import type { FacultyProfileData } from "../../../components/FacultyProfile/types";
import vinay from "../../../assets/images/Chemistrydepartment/vinay-chem.jpg";
import sangeetha from "../../../assets/images/Chemistrydepartment/sangeetha-chem.jpg";

export const chemistryFacultyProfiles: FacultyProfileData[] = [
  {
    id: "dr-vinay-kumar-b",
    name: "Dr. Vinay Kumar B",
    designation: "Associate Professor & HOD",
    image: vinay,
    imageAlt: "Dr. Vinay Kumar B",
    email: "vinay.chem@bgscet.ac.in",
    joiningDate: "30/09/2022",
    qualifications: ["M.Sc", "PhD"],
    experience: "12 years",
    teachingInterests: ["Industrial Chemistry"],
    subjectsTaught: ["Applied Chemistry"],
    profiles: {
      orcid: "0000-0001-8298-8267",
    },
  },
  {
    id: "dr-sangeetha-s",
    name: "Dr. Sangeetha S",
    designation: "Assistant Professor",
    image: sangeetha,
    imageAlt: "Dr. Sangeetha S",
    email: "sangeetha.chem@bgscet.ac.in",
    joiningDate: "28/09/2022",
    qualifications: ["PhD"],
    experience: "6.5 years",
    teachingInterests: ["Metal-Organic Frameworks"],
    subjectsTaught: ["Applied Chemistry"],
  },
];

export default chemistryFacultyProfiles;
