import type { FacultyProfileData } from "../../../components/FacultyProfile/types";
import chaitra from "../../../assets/images/isedepartment/iseFaculty/chaitra-ise.jpg";
import anoop from "../../../assets/images/isedepartment/iseFaculty/Anoop-ISE.jpg";
import hemalatha from "../../../assets/images/isedepartment/iseFaculty/Hemaltha-ISE.jpg";
import jyothi from "../../../assets/images/isedepartment/iseFaculty/Jyothi-ISE.jpg";
import susmitha from "../../../assets/images/isedepartment/iseFaculty/Sushmitha.jpg";
import sheshan from "../../../assets/images/isedepartment/iseFaculty/Sheshan-ISE.jpg";
import arpitha from "../../../assets/images/isedepartment/iseTechFaculty/Arpitha.jpg";
import mamatha from "../../../assets/images/isedepartment/iseTechFaculty/mamatha-ise.jpg";

export const iseFacultyProfiles: FacultyProfileData[] = [
  {
    id: "dr-chaitra-naveen",
    name: "Dr. Chaitra Naveen",
    designation: "Professor and HOD",
    image: chaitra,
    imageAlt: "Dr. Chaitra Naveen",
    email: "hod.ise@bgscet.ac.in",
    joiningDate: "19/10/2024",
    qualifications: ["PhD"],
    experience: "20 years",
    teachingInterests: [
      "WSN",
      "Data Mining",
      "AI",
    ],
    subjectsTaught: [
      "OS",
      "AINN",
      "Data Mining",
      "Green Computing",
      "Big Data Analytics",
      "PPP",
    ],
    profiles: {
      googleScholar: "UbHnWSQAAAAJ",
      orcid: "0000-0001-9161-2843",
      linkedIn: "https://www.linkedin.com/in/vedhac",
    },
  },
  {
    id: "prof-anoop-n-prasad",
    name: "Anoop N Prasad",
    designation: "Assistant Professor",
    image: anoop,
    imageAlt: "Anoop N Prasad",
    email: "anoop.ise@bgscet.ac.in",
    joiningDate: "16/10/2023",
    qualifications: ["B.E", "M.Tech", "PhD"],
    experience: "9 years",
    teachingInterests: [
      "Data Science",
      "Machine Learning",
    ],
    subjectsTaught: [
      "Data Structures",
      "Theory of Computing",
      "System Software",
      "Compiler Design",
      "AI and ML",
    ],
    profiles: {
      googleScholar: "c-snwzMAAAAJ",
    },
  },
  {
    id: "prof-hemalatha-k-n",
    name: "Hemalatha K N",
    designation: "Assistant Professor",
    image: hemalatha,
    imageAlt: "Hemalatha K N",
    email: "hemalatha.ise@bgscet.ac.in",
    joiningDate: "05-10-2023",
    qualifications: ["B.E", "M.Tech", "PhD"],
    experience: "13 years",
    teachingInterests: [
      "Blockchain",
      "IoT",
    ],
    subjectsTaught: [
      "Digital Design & Computer Organisation",
      "Electronics",
      "IoT",
      "Embedded Systems",
      "Microcontroller",
    ],
  },
  {
    id: "prof-jyothi-r",
    name: "Jyothi R",
    designation: "Assistant Professor",
    image: jyothi,
    imageAlt: "Jyothi R",
    email: "jyothi.ise@bgscet.ac.in",
    joiningDate: "10-03-2023",
    qualifications: ["B.E", "M.Tech", "PhD"],
    experience: "10 years",
    teachingInterests: [
      "Artificial Intelligence",
      "Machine Learning",
    ],
    subjectsTaught: [
      "Data Structures",
      "Cyber Security",
      "Design and Analysis of Algorithms",
      "Cryptography",
      "Computer Organization",
    ],
  },
  {
    id: "prof-sushmita-n-s",
    name: "SUSHMITA N S",
    designation: "Assistant Professor",
    image: susmitha,
    imageAlt: "SUSHMITA N S",
    email: "sushmitha.ise@bgscet.ac.in",
    joiningDate: "04/08/2025",
    qualifications: ["B.E", "M.Tech"],
    experience: "10 years",
    teachingInterests: ["Machine Learning"],
    subjectsTaught: [
      "Software Engineering",
      "Computer Organization",
      "C Programming",
      "Information Network Security",
      "Shell Programming",
    ],
  },
  {
    id: "prof-sheshan-s-maniyur",
    name: "Sheshan S Maniyur",
    designation: "Assistant Professor",
    image: sheshan,
    imageAlt: "Sheshan S Maniyur",
    email: "sheshan.ise@bgscet.ac.in",
    joiningDate: "02/09/2026",
    qualifications: ["M.Tech in Data Sciences"],
    experience: "Fresher",
    teachingInterests: [
      "Artificial Intelligence",
      "Machine Learning",
    ],
    subjectsTaught: [
      "Artificial Intelligence",
      "GitLab",
    ],
  },
  {
    id: "arpitha-n-d",
    name: "Arpitha N D",
    designation: "Lab Instructor",
    image: arpitha,
    imageAlt: "Arpitha N D",
    email: "Arpitha.ise@bgscet.ac.in",
    joiningDate: "07-05-2025",
    qualifications: ["Diploma"],
    experience: "2 years",
  },
  {
    id: "l-mamatha",
    name: "L Mamatha",
    designation: "Programmer",
    image: mamatha,
    imageAlt: "L Mamatha",
    email: "mamatha.ln.18@gmail.com",
    joiningDate: "04-06-2026",
    qualifications: ["B.E", "B.E in ECE"],
    experience: "Worked as a Test Engineer in ATL Company and as a Coordinator in Soundararaja Institution",
    teachingInterests: [
      "Electronics",
      "C",
      "C++",
      "Programming Languages",
    ],
  },
];

export default iseFacultyProfiles;