import type { FacultyProfileData } from "../../../components/FacultyProfile/types";

import ashwini from "../../../assets/images/aidsdepartment/aidsFaculty/ashwini-aids.jpg";
import chadini from "../../../assets/images/aidsdepartment/aidsFaculty/chandini-aids.jpg";
import mamatha from "../../../assets/images/aidsdepartment/aidsFaculty/mamatha-aids.jpg";
import padma from "../../../assets/images/aidsdepartment/aidsFaculty/padma-aids.jpg";
import parvathi from "../../../assets/images/aidsdepartment/aidsFaculty/Parvathi.jpg";
import sushma from "../../../assets/images/aidsdepartment/aidsFaculty/sushma-aids.jpg";
import sindhuG from "../../../assets/images/aidsdepartment/aidsFaculty/sindhu-aids.jpg";
import manjunatha from "../../../assets/images/aidsdepartment/aidsFaculty/manjunath-aids.jpg";
import Sindhu from "../../../assets/images/aidsdepartment/AI-DS-TECHFACULTY/Sindhu.jpg";
import nivedhita from "../../../assets/images/aidsdepartment/AI-DS-TECHFACULTY/Niveditha.jpeg";

export const aidsFacultyProfiles: FacultyProfileData[] = [
  {
    id: "dr-parvathi-c",
    name: "Dr. Parvathi C",
    designation: "Professor and HOD",
    image: parvathi,
    joiningDate: "05-10-2023",
    qualifications: ["M.Tech", "PhD"],
    experience: "17.5 years",
    teachingInterests: ["WSN", "AI/ML", "Data Science"],
    subjectsTaught: ["Introduction to IoT", "Operations Research", "Discrete Mathematics", "R Programming", "Database Management System", "Ad Hoc Networks"],
    profiles: { googleScholar: "qqmRpvwAAAAJ" },
  },
  {
    id: "mamatha-jadhav-v",
    name: "Mamatha Jadhav V",
    designation: "Associate Professor",
    image: mamatha,
    joiningDate: "20-09-2023",
    qualifications: ["M.Tech"],
    experience: "25 years",
    teachingInterests: ["DBMS", "Computer Networks"],
    subjectsTaught: ["C", "C++", "Data Structures", "DBMS", "Data Communications", "Computer Networks"],
    profiles: { linkedIn: "https://www.linkedin.com/in/mamatha-dalvi-757a3a290/" },
  },
  {
    id: "sindhu-g",
    name: "Sindhu G",
    designation: "Assistant Professor",
    image: sindhuG,
    joiningDate: "04-10-2024",
    qualifications: ["BE", "M.Tech", "PhD"],
    experience: "6 years",
    teachingInterests: ["Cloud Computing", "IoT", "ML", "Data Analytics"],
    subjectsTaught: ["Finite Automata", "Operating System", "User Interface Design", "Data Analytics", "Cloud Computing"],
    profiles: { googleScholar: "icJFIx0AAAAJ", linkedIn: "https://www.linkedin.com/in/sindhu-g-354713122/" },
  },
  {
    id: "sushma-m",
    name: "Sushma M",
    designation: "Assistant Professor",
    image: sushma,
    joiningDate: "04-10-2024",
    qualifications: ["M.Tech", "PhD"],
    experience: "5 years",
    teachingInterests: ["Image Processing", "Big Data", "Data Science"],
    subjectsTaught: ["Operating System", "Computer Organization", "Unix Shell/Unix System", "Web Technology", "User Interface Design"],
    profiles: { linkedIn: "https://www.linkedin.com/in/sushma-m-892b8920b/" },
  },
  {
    id: "manjunatha-e-c",
    name: "Manjunatha E C",
    designation: "Assistant Professor",
    image: manjunatha,
    joiningDate: "29/01/2025",
    qualifications: ["BE", "M.Tech"],
    experience: "4 years",
    teachingInterests: ["Artificial Intelligence", "Database Systems", "Programming Languages", "Networking"],
    subjectsTaught: ["OOP with Java", "Computer Networks", "Business Intelligence", "Blockchain Technology", "Database Management Systems"],
  },
  {
    id: "dr-chandini-a-g",
    name: "Dr. Chandini A G",
    designation: "Assistant Professor",
    image: chadini,
    joiningDate: "30/01/2025",
    qualifications: ["PhD"],
    experience: "3 years",
    teachingInterests: ["IoT", "Blockchain Technology", "E & C"],
    subjectsTaught: ["IoT", "Introduction to Python", "Operating Systems", "CoA", "Basic Electronics"],
    profiles: { googleScholar: "HMAENgUAAAAJ", linkedIn: "https://www.linkedin.com/in/chandini-megu-15599bb1/" },
  },
  {
    id: "ashwini-r",
    name: "Ashwini R",
    designation: "Assistant Professor",
    image: ashwini,
    joiningDate: "14-08-2025",
    qualifications: ["BE (CSE)", "M.Tech (CSE)"],
    experience: "7 years",
    teachingInterests: ["Machine Learning"],
    subjectsTaught: ["SEPM", "SE", "ML", "C Programming", "Python"],
  },
  {
    id: "padma-karekere-ramakrishna",
    name: "Padma Karekere Ramakrishna",
    designation: "Assistant Professor",
    image: padma,
    joiningDate: "02/09/2026",
    qualifications: ["BE", "M.Tech"],
    experience: "5 years",
    teachingInterests: ["Basic Electronics", "Digital System Design", "Computer Networks", "Artificial Intelligence", "Python"],
    subjectsTaught: ["Artificial Intelligence", "Digital Design and Computer Organization", "Business Analytics", "Operating Systems", "C Programming"],
    profiles: { linkedIn: "https://www.linkedin.com/in/padma-karekere-94b29261" },
  },
  {
    id: "ms-sindhu",
    name: "Ms Sindhu",
    designation: "Programmer",
    image: Sindhu,
  },
  {
    id: "niveditha-p-r",
    name: "Niveditha P R",
    designation: "SDC",
    image: nivedhita,
  },
];

export default aidsFacultyProfiles;
