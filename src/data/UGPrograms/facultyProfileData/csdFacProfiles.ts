import type { FacultyProfileData } from "../../../components/FacultyProfile/types";
import aishwarya from "../../../assets/images/csddepartment/csdFaculty/aishwarya-csd.jpg";
import apoorva from "../../../assets/images/csddepartment/csdFaculty/apoorva-csd.jpg";
import chandrakala from "../../../assets/images/csddepartment/csdFaculty/chandrakala-csd.jpg";
import madhu from "../../../assets/images/csddepartment/csdFaculty/Madhu-CSD.jpg";
import nagaraju from "../../../assets/images/csddepartment/csdFaculty/Nagaraj-CSD.jpg";
import sushma from "../../../assets/images/csddepartment/csdFaculty/sushma-csd.jpg";
import trisha from "../../../assets/images/csddepartment/csdFaculty/thrisha-csd.jpg";
import chethan from "../../../assets/images/csddepartment/csdTechFaculty/chethan-csd.jpg";
import kavya from "../../../assets/images/csddepartment/csdTechFaculty/kavya-csd.jpg";

export const csdFacultyProfiles: FacultyProfileData[] = [
  {
    id: "dr-madhu-patil",
    name: "Dr. Madhu Patil",
    designation: "Professor and HOD",
    image: madhu,
    imageAlt: "Dr. Madhu Patil",
    email: "hod.csd@bgscet.ac.in",
    joiningDate: "17/10/2022",
    qualifications: ["PhD"],
    experience: "20 years",
    teachingInterests: ["Wireless Network", "Communication"],
    subjectsTaught: ["Computer Networks", "Microcontroller", "Embedded System"],
    profiles: {
      orcid: "0000-0003-3585-4009",
    },
  },
  {
    id: "dr-chandrakala-h-l",
    name: "Dr. Chandrakala H L",
    designation: "Associate Professor",
    image: chandrakala,
    imageAlt: "Dr. Chandrakala H L",
    joiningDate: "10-04-2024",
    qualifications: ["PhD"],
    experience: "31 years",
    teachingInterests: ["Network", "Cloud Computing", "IoT"],
    subjectsTaught: ["JAVA", "C++", "Cloud Computing", "Networks", "Cyber Security"],
    profiles: {
      googleScholar: "fk8DLswAAAAJ",
      orcid: "0000-0002-3274-2127",
    },
  },
  {
    id: "nagaraj-b-kalligudd",
    name: "Nagaraj .B. Kalligudd",
    designation: "Assistant Professor",
    image: nagaraju,
    imageAlt: "Nagaraj B Kalligudd",
    joiningDate: "04-09-2024",
    qualifications: ["M.Tech (CSE)"],
    experience: "10 years in IT and 2 years in teaching",
    teachingInterests: ["Web Technologies", "Cyber Security"],
    subjectsTaught: ["Operating System", "Introduction to Cyber Security", "Data Analytics with Excel", "Computer Organisation"],
    profiles: {
      linkedIn: "nagarajkalligudd",
    },
  },
  {
    id: "aishwarya-s",
    name: "Aishwarya.S",
    designation: "Assistant Professor",
    image: aishwarya,
    imageAlt: "Aishwarya S",
    joiningDate: "04/08/2025",
    qualifications: ["B.E", "M.Tech"],
    experience: "2 years 6 months in IT, 6 months as Assistant Professor in SVIT",
    teachingInterests: ["Networking"],
    subjectsTaught: ["IDT (Innovation and Design Thinking)"],
  },
  {
    id: "trisha-s",
    name: "Trisha S",
    designation: "Assistant Professor",
    image: trisha,
    imageAlt: "Trisha S",
    joiningDate: "04/08/2025",
    qualifications: ["B.E", "M.Tech"],
    experience: "2 years 6 months in IT, 6 months as Assistant Professor in SVIT",
    teachingInterests: ["AI", "Cyber Security"],
  },
  {
    id: "sushma-r",
    name: "Sushma R",
    designation: "Assistant Professor",
    image: sushma,
    imageAlt: "Sushma R",
    joiningDate: "05/08/2026",
    qualifications: ["B.E", "M.Tech"],
    experience: "3.5 years",
    teachingInterests: [
      "Embedded System",
      "Microcontrollers",
      "Digital System Design",
      "Digital Signal Processing",
      "Control System and Electronics & Communication",
    ],
    subjectsTaught: [
      "Microcontroller",
      "Digital Design and Computer Organization",
      "Introduction to Electronics and Communication",
      "Digital Signal Processing",
      "Control System",
    ],
  },
  {
    id: "apoorva-i-s",
    name: "Apoorva I S",
    designation: "Assistant Professor",
    image: apoorva,
    imageAlt: "Apoorva I S",
    joiningDate: "01/09/2026",
    qualifications: ["B.E", "M.Tech (CSE)"],
    experience: "Fresher",
    teachingInterests: [
      "C programming",
      "Software Engineering",
      "JAVA (OOPs)",
      "Operating System",
      "Research Methodology",
    ],
  },
  {
    id: "kavya-r",
    name: "KAVYA R",
    designation: "Programmer",
    image: kavya,
    imageAlt: "Kavya R",
    joiningDate: "06/01/2025",
    qualifications: ["MCA"],
    experience: "4 months as Software Engineer and 1 year as Manual Test Engineer (1.4 years total)",
    teachingInterests: ["Cooking", "Reading", "Embroidery"],
  },
  {
    id: "chethan-kumar-n-k",
    name: "Chethan Kumar N K",
    designation: "Computer Operator",
    image: chethan,
    imageAlt: "Chethan Kumar N K",
    joiningDate: "01-02-2024",
    qualifications: ["SSLC"],
    experience: "13 years",
    teachingInterests: ["Hardware and Networking"],
  },
];

export default csdFacultyProfiles;
