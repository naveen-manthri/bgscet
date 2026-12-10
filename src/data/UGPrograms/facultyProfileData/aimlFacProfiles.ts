import type { FacultyProfileData } from "../../../components/FacultyProfile/types";
import hemadarshini from "../../../assets/images/aimldepartment/aimlFaculty/hemadarshini-aiml.jpg";
import jalaja from "../../../assets/images/aimldepartment/aimlFaculty/Jalaja-aiml.jpg";
import lakshmiG from "../../../assets/images/aimldepartment/aimlFaculty/lakshmiG-aiml.jpg";
import laxmi from "../../../assets/images/aimldepartment/aimlFaculty/laxmi-aiml.jpg";
import manjula from "../../../assets/images/aimldepartment/aimlFaculty/Manjula-AIML.jpg";
import narendra from "../../../assets/images/aimldepartment/aimlFaculty/narendraKumar.png";
import prathyaksha from "../../../assets/images/aimldepartment/aimlFaculty/prathyaksha-aiml.jpg";
import ravikiran from "../../../assets/images/aimldepartment/aimlFaculty/ravikiran-aiml.jpg";
import vandhana from "../../../assets/images/aimldepartment/aimlFaculty/vandhana-aiml.jpg";
import akshata from "../../../assets/images/aimldepartment/AIML-TECHFACULTY/Akshata.jpg";
import monica from "../../../assets/images/aimldepartment/AIML-TECHFACULTY/Monica.png";
import ranjitha from "../../../assets/images/aimldepartment/AIML-TECHFACULTY/ranjitha_sbgscet.jpg";
import rithika from "../../../assets/images/aimldepartment/AIML-TECHFACULTY/Rithika.jpg";
import harshitha from "../../../assets/images/aimldepartment/AIML-TECHFACULTY/Harshitha-AIML.jpg";

export const aimlFacultyProfiles: FacultyProfileData[] = [
  {
    id: "dr-jalaja-g",
    name: "Dr. Jalaja G",
    designation: "Professor and HOD",
    image: jalaja,
    joiningDate: "5th Oct 2023",
    qualifications: ["BE", "MTech", "PhD"],
    experience: "24 years",
    teachingInterests: ["Deep Learning", "Text Mining", "Image Processing"],
    subjectsTaught: ["Operating Systems", "Logic Design", "Microprocessor", "Artificial Intelligence", "Design and Analysis of Algorithm", "Computer Architecture", "Computer Organisation"],
    profiles: { googleScholar: "awI_oFoAAAAJ", orcid: "0000-0001-5620-9100", linkedIn: "https://www.linkedin.com/in/dr-jalaja-g-b231411b2/" },
  },
  {
    id: "dr-manjula-l",
    name: "Dr. Manjula L",
    designation: "Associate Professor",
    image: manjula,
    joiningDate: "09/09/2024",
    qualifications: ["BE", "MTech", "PhD"],
    experience: "13 years",
    teachingInterests: ["Machine Learning", "IoT", "Network and Security"],
    subjectsTaught: ["Computer Networks", "Data Communication", "Data Structures", "Operating System", "Principle of Programming with C", "Analysis and Design of Algorithms"],
  },
  {
    id: "vandana-s-sardar",
    name: "Vandana S Sardar",
    designation: "Assistant Professor",
    image: vandhana,
    joiningDate: "11-04-2022",
    qualifications: ["ME Computer Engineering"],
    experience: "22 years",
    teachingInterests: ["Information Retrieval"],
    subjectsTaught: ["Principles of Programming Language", "Data Structures", "Theory of Computation", "Operating System", "Algorithms", "Information Retrieval", "Object Oriented Programming"],
    profiles: { googleScholar: "https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&q=vandana+sardar&btnG=", linkedIn: "https://www.linkedin.com/in/vandana-sudhakar-sardar-b8663310/" },
  },
  {
    id: "pratyaksha-s",
    name: "Pratyaksha S",
    designation: "Assistant Professor",
    image: prathyaksha,
    joiningDate: "30/1/2025",
    qualifications: ["M.Tech"],
    experience: "2 years",
    teachingInterests: ["Machine Learning", "Image Processing"],
    subjectsTaught: ["Python", "DBMS", "C Programming", "Software Testing"],
    profiles: { linkedIn: "https://www.linkedin.com/in/pratyaksha-gowda-954305246/" },
  },
  {
    id: "laxmi",
    name: "Laxmi",
    designation: "Assistant Professor",
    image: laxmi,
    joiningDate: "06/08/2025",
    qualifications: ["M.Tech", "PhD"],
    experience: "6.10 years",
    teachingInterests: ["Machine Learning", "Data Structures"],
    subjectsTaught: ["Data Structures", "Analysis and Design of Algorithms", "Machine Learning", "Theory of Computations"],
    profiles: { orcid: "0009-0005-3851-0035", linkedIn: "https://in.linkedin.com/in/sumanth-c-gowda" },
  },
  {
    id: "hemadarshini-m-p",
    name: "Hemadarshini M P",
    designation: "Assistant Professor",
    image: hemadarshini,
    joiningDate: "24/08/2026",
    qualifications: ["M.Tech (CS)"],
    experience: "Fresher",
    teachingInterests: ["Software Engineering", "C Programming", "Operating Systems", "Research Methodology", "DBMS"],
    profiles: { linkedIn: "http://linkedin.com/in/hemadarshini-m-p-012970402" },
  },
  {
    id: "dr-narendra-kumar",
    name: "Dr. Narendra Kumar",
    designation: "Professor",
    image: narendra,
    joiningDate: "03/09/2026",
    qualifications: ["BE", "M.Tech", "MBA", "PhD", "PG Certification"],
    experience: "25 years",
    teachingInterests: ["AIoT", "Edge AI", "Signal Processing", "Embedded Systems"],
    subjectsTaught: ["Software Engineering and Project Management", "Microcontrollers", "Introduction to Data Science", "Internet of Things", "Computer Networks"],
    profiles: { googleScholar: "BbI4dyMAAAAJ", linkedIn: "https://www.linkedin.com/in/dr-narendra-kumar-raj-b2b1161a3/" },
  },
  {
    id: "lakshmi-g",
    name: "Lakshmi G",
    designation: "Assistant Professor",
    image: lakshmiG,
    joiningDate: "17/09/2026",
    qualifications: ["M.Tech (CS)"],
    experience: "24 years (Industry Background)",
    teachingInterests: ["Project Management", "Prompt Engineering"],
    subjectsTaught: ["Project Management", "Software Engineering", "Introduction to Cybersecurity"],
    profiles: { linkedIn: "http://www.linkedin.com/in/lakshmi-g-a3672553" },
  },
  {
    id: "dr-ravikiran-h-k",
    name: "Dr. Ravikiran H K",
    designation: "Professor",
    image: ravikiran,
    joiningDate: "23/09/2026",
    qualifications: ["BE", "M.Tech"],
    experience: "16 years",
    teachingInterests: ["Image Processing", "Antenna Design"],
    subjectsTaught: ["Image Processing", "Network Analysis", "Network Security", "Control Systems", "Multimedia Communication"],
  },
  {
    id: "akshata-s-aiholli",
    name: "Akshata S Aiholli",
    designation: "Programmer",
    image: akshata,
    joiningDate: "10/03/2023",
    qualifications: ["BE"],
    experience: "7 months",
  },
  {
    id: "harshitha",
    name: "Ms Harshitha",
    designation: "Programmer",
    image: harshitha,
  },
  {
    id: "ranjitha-s",
    name: "Ranjitha S",
    designation: "Programmer",
    image: ranjitha,
    joiningDate: "01/09/2025",
    qualifications: ["Diploma in Computer Science & Engineering", "Bachelor of Computer Applications (BCA)"],
    experience: "Five and above years in Graphic Designing",
    teachingInterests: ["Photography", "Graphics"],
  },
  {
    id: "rithika-c-k",
    name: "Rithika C K",
    designation: "Programmer",
    image: rithika,
    joiningDate: "13/10/2025",
    qualifications: ["Bachelor of Computer Applications (BCA)"],
    experience: "Fresher",
    teachingInterests: ["Python", "HTML", "CSS"],
  },
  {
    id: "monica-s",
    name: "Monica S",
    designation: "Programmer",
    image: monica,
    joiningDate: "01/12/2025",
    qualifications: ["BSc Computer Science"],
    experience: "Fresher",
    teachingInterests: ["Python", "Django", "React JS", "Database"],
  },
];

export default aimlFacultyProfiles;
