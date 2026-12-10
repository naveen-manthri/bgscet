import careerImage from "../../assets/images/csedepartment/career-opportunities.jpg";


import csdBannerImage from "../../assets/images/csddepartment/csd-banner.png";
import csdBannerImage1 from "../../assets/images/csddepartment/csd-banner1.jpg";
import { csdFacultyProfiles } from "./facultyProfileData/csdFacProfiles";
import trishaS from "../../assets/images/csddepartment/csdFaculty/thrisha-csd.jpg";
import sushma from "../../assets/images/csddepartment/csdFaculty/sushma-csd.jpg";
import apoorva from "../../assets/images/csddepartment/csdFaculty/apoorva-csd.jpg";
// import sowjanyaK from "../../assets/images/csddepartment/Sowjanya-K.png";
// import sanjitha from "../../assets/images/csddepartment/sanjitha.jpeg";
import nagarajKalligud from "../../assets/images/csddepartment/csdFaculty/Nagaraj-CSD.jpg";
import drChandrakalaHL from "../../assets/images/csddepartment/csdFaculty/chandrakala-csd.jpg";
import hod from "../../assets/images/csddepartment/csdFaculty/Madhu-CSD.jpg";
import aishwaryaS from "../../assets/images/csddepartment/csdFaculty/aishwarya-csd.jpg";
import kavya from "../../assets/images/csddepartment/csdTechFaculty/kavya-csd.jpg";
import chethanKumar from "../../assets/images/csddepartment/csdTechFaculty/chethan-csd.jpg";
import event1Image from "../../assets/images/csddepartment/CSD-EVENTS/CSD-EVENTS-1.jpeg";
import event2Image from "../../assets/images/csddepartment/CSD-EVENTS/CSD-EVENTS-2.jpeg";
import event3Image from "../../assets/images/csddepartment/CSD-EVENTS/CSD-EVENTS-3.jpeg";
import event4Image from "../../assets/images/csddepartment/CSD-EVENTS/CSD-EVENTS-4.jpeg";
import event5Image from "../../assets/images/csddepartment/CSD-EVENTS/CSD-EVENTS-5.jpeg";
import internalIdeathonImage from "../../assets/images/csddepartment/CSD-EVENTS/internalIdeathon.jpeg";
import gttcImage from "../../assets/images/csddepartment/CSD-EVENTS/gttc.jpeg";
import networkTrafficImage from "../../assets/images/csddepartment/CSD-EVENTS/networkTraffic.jpeg";
import deepLearningImage from "../../assets/images/csddepartment/CSD-EVENTS/deepLearning.jpeg";
import rpaAiImage from "../../assets/images/csddepartment/CSD-EVENTS/rpa-ai.jpeg";

import nityashreeImage from "../../assets/images/csddepartment/CSD-ACHIEVEMENTS/Nityashree-1.jpeg";
import toppers3SemImage from "../../assets/images/csddepartment/CSD-ACHIEVEMENTS/3-sem-toppers-2023-batch.jpeg";
import toppers5SemImage from "../../assets/images/csddepartment/CSD-ACHIEVEMENTS/5th-sem-toppers-2022-batch.jpeg";
import toppers4SemImage from "../../assets/images/csddepartment/CSD-ACHIEVEMENTS/Topper-Batch-2022-2026-4th-SEM.jpeg";
import radhikaLikithaImage from "../../assets/images/csddepartment/CSD-ACHIEVEMENTS/Radhika-Ran-Likitha.jpeg";
import volleyballImage from "../../assets/images/csddepartment/CSD-ACHIEVEMENTS/AbhisheK-Prateek-Surendra-VOLLEYBALL.jpg";
import iotCompetitionImage from "../../assets/images/csddepartment/CSD-ACHIEVEMENTS/Inter-Collg-IOT-Project-Competition-2023.jpg";
import csdLabImage from "../../assets/images/csddepartment/CSD-ACHIEVEMENTS/3rd-sem-CSD-LAB.jpeg";


import type {
  DepartmentTab,
  HodMessage,
  AboutDepartment,
  CareerOpportunities,
  InfrastructureFaculty,
  DepartmentVisionMission,
  FacultyMember,
  AchievementSectionData,
  DepartmentEventsData,
  UGDepartmentData,
} from "../../types/ugprograms";


export const departmentTabs: DepartmentTab[] = [
  {
    id: "about",
    label: "About Department",
  },
  {
    id: "vision",
    label: "Vision & Mission",
  },
  {
    id: "faculty",
    label: "Faculty",
  },
  {
    id: "achievements",
    label: "Achievements",
  },
  {
    id: "events",
    label: "Events & Newsletter",
  },
];


export const hodMessage: HodMessage = {
  title: "HOD's Message",

  image: hod,

  name: "Dr.Madhu Patil",

  designation: [
    "Professor and HOD",
    "Department of CSD",
    "Watch on YouTube",
  ],

  description: `Welcome to Department of Computer Science and design. Computer Science and Design is a field that combines the principles of computer science with the principles of design. It is an interdisciplinary field that involves the study of software development, human-computer interaction, and user experience design.The main objective of Computer Science and Design is to create software that is not only functional but also visually appealing, with an emphasis on usability and accessibility.Computer Science and Design involves the study of programming languages, data structures, algorithms, software engineering, and user experience design.

The Department is committed to work towards developing Engineers with a rich blend of competent, technical, managerial and social skills and contribute to the societal needs and nation building. We are focused not only to deliver technical education to our students but also the leadership proficiencies through which they can lead to economic development to others. The intellectual ambiance in the Department of CSD is conducive for the holistic development of the students. The excellent infrastructure, experienced and scholarly team of faculty members are dedicated to strengthen effective teaching learning process there by ensuring quality education.

The Department focusses on students to acquire skills in programming languages, data structures, algorithms, software engineering, and user experience design. Our goal is to provide students with a balance of intellectual and practical experiences that enable them to serve a variety of societal needs. In our department students are nurtured to become best software professionals as Project Managers, System Analysts or Team leaders in Industry or become Entrepreneurs in their own innovative way. The Department seeks to combine excellence in education with service to the industry.`
};


export const aboutDepartment: AboutDepartment = {
  title: "About CSD",

  description: `The Department of Computer Science and Design was established in the academic year 2022–23 with an intake of 60. The programme combines core design courses with a strong foundation in programming. Students develop creative solutions in areas such as animation, AI-powered gaming, virtual reality and augmented reality. Career fields include entertainment, digital analytics, mobile application development, web and product design, cyber security, multimedia and other interactive industries. The first year is common to all engineering branches; later years cover core CSD subjects and electives.

CSD aims to develop graduates who are skilled in computing approaches, tools and technologies, and experienced in design approaches and new media technologies. The programme combines core courses in computer science and design with electives in computer science, design and digital media, emphasizing interactive design and methods.

The four-year BE programme prepares students for the IT and digital media industries, including gaming, animation and virtual/augmented reality, and supports higher studies in CS/IT or Design. Focus areas include Object Oriented Modeling and Design, Computer Graphics, Data Visualization, Image Processing, Spatial Computing, Mobile Computing, Information Retrieval, Computer Vision, Machine Learning, GPU Computing and Design Patterns.`
};


export const careerOpportunities: CareerOpportunities = {
  title: "Career Opportunities",

  description:
    "Huge employment opportunities available for CSD engineers & have significantly increased across the global market in the past couple of years, in the field of",
  image: careerImage,

  opportunities: [
    "Design Engineer",
    "UX Designer",
    "Graphics Designer",
    "Computer Scientist",
    "Systems Architect",
    "Software Engineer",
    "Games Developer",
    "3D Programmer",
    "Web Developer",
    "Cyber-Security Consultant",
    "Data Engineer",
    "Machine Learning Engineer",
    "Mobile Application Developer",
  ],
};


export const infrastructureFaculty: InfrastructureFaculty = {
  title: "Infrastructure & Faculty",

  description:
    "The department will have the best infrastructure with the latest high-end computing facilities to cater to the academic needs of the VTU-prescribed syllabus and provide a real-time experience to the students. The department will have renowned faculty members with long academic experience and experts from industries in India and abroad.",
};


export const visionMission: DepartmentVisionMission = {
  vision: {
    title: "Vision",

    description:
      "To produce globally competent software Professionals with Strong Computing skills and Design based approaches",
  },

  mission: {
    title: "Mission",

    points: [
      "M1: To formulate intellectual, professional and ethical graduates proficient in meeting challenges in Computer Science and Design through an effective teaching-learning process.",
      "M2: To develop knowledgeable individuals for a dynamic industrial scenario.",
      "M3: To inculcate research and entrepreneurial skills, along with human values, to cater to society's needs.",
    ],
  },
};


export const facultyMembers: FacultyMember[] = [
  {
  id: 1,
  image: hod,
  name: "Dr. Madhu Patil",
  designation: "Professor and HOD",
  profileId: "dr-madhu-patil",
},
{
  id: 2,
  image: drChandrakalaHL,
  name: "Dr. Chandrakala H L",
  designation: "Associate Professor",
  profileId: "dr-chandrakala-h-l",
},
{
  id: 3,
  image: nagarajKalligud,
  name: "Prof. Nagaraj B Kalligudd",
  designation: "Assistant Professor",
  profileId: "nagaraj-b-kalligudd",
},
// {
//   id: 4,
//   image: sanjitha,
//   name: "Prof. Sanjitha S",
//   designation: "Assistant Professor",
// },
// {
//   id: 5,
//   image: sowjanyaK,
//   name: "Sowjanya K",
//   designation: "Assistant Professor",
// },
{
  id: 4,
  image: aishwaryaS,
  name: "Prof. Aishwarya.S",
  designation: "Assistant Professor",
  profileId: "aishwarya-s",
},
{
  id: 5,
  image: trishaS,
  name: "Prof. Trisha S",
  designation: "Assistant Professor",
  profileId: "trisha-s",
},
{
  id : 6,
  image : sushma,
  name: "Prof. Sushma R",
  designation : "Assistant Professor",
  profileId: "sushma-r",
},
{
  id : 7,
  image : apoorva,
  name: "Prof. Apoorva I S",
  designation : "Assistant Professor",
  profileId: "apoorva-i-s",
},
];

export const technicalFacultyMembers: FacultyMember[] = [
  {
    id: 1,
    image: kavya,
    name: "KAVYA R",
    designation: "Programmer",
    profileId: "kavya-r",
  },

  {
    id: 2,
    image: chethanKumar,
    name: "Chethan Kumar N K",
    designation: "Computer Operator",
    profileId: "chethan-kumar-n-k",
  },
];

export const technicalSupportTeam: FacultyMember[] = [
  {
    id: 1,
    image: kavya,
    name: "KAVYA R",
    designation: "Programmer",
  },
  {
    id: 2,
    image: chethanKumar,
    name: "Chethan Kumar N K",
    designation: "Computer Operator",
  },
];



export const achievementData: AchievementSectionData = {
  title: "Student Success Stories",

  achievements: [
    {
      id: 1,
      title:
        "Nityashree, CSD Department Won 1st Place On-Spot Painting at VTU Youth Festival!",
      image: nityashreeImage,
      alt: "Nityashree won 1st place in on-spot painting at VTU Youth Festival",
    },

    {
      id: 2,
      title:
        "Toppers of the Batch 2023-2027 in the 3rd Semester in VTU Examination",
      image:toppers3SemImage,
      alt: "Toppers of Batch 2023-2027 in 3rd semester VTU examination",
    },

    {
      id: 3,
      title:
        "Toppers of the Batch 2022-2026 in the 5th Semester in VTU Examination",
      image: toppers5SemImage,
      alt: "Toppers of Batch 2022-2026 in 5th semester VTU examination",
    },

    {
      id: 4,
      title:
        "Toppers of the Batch 2022-2026 in the 4th Semester in VTU Examination Held in August-September 2024",
      image: toppers4SemImage,
      alt: "Toppers of Batch 2022-2026 in 4th semester VTU examination",
    },

    {
      id: 5,
      title:
        "Radhika Rani Y P and Likitha J N, Students of 3rd Sem CSD Actively Participated in VTU Volleyball Tournament 2023-2024 Organized by KIT Tiptur on 11/12/2023 and 12/12/2023.",
      image:radhikaLikithaImage,
      alt: "Radhika Rani Y P and Likitha J N participated in VTU volleyball tournament",
    },

    {
      id: 6,
      title:
        "Abhishek, Prateek and Surendra, Students of 3rd Sem CSD Actively Participated in VTU Volleyball Tournament 2023-2024 Organized by HKBK College of Engineering, Bangalore on 09/02/2024.",
      image: volleyballImage,
      alt: "CSD students participated in VTU volleyball tournament organized by HKBK College of Engineering",
    },

    {
      id: 7,
      title:
        "1st Sem CSD Students Who Opted for IoT Under Emerging Technology Course of BGS College of Engineering and Technology, Bengaluru, Participated in Inter College IoT Project Competition-2023 Organized by BIT, Bangalore in Association with BIT IEEE Computer Society SB Chapter & IQAC.",
      image:iotCompetitionImage,
      alt: "CSD students participated in Inter College IoT Project Competition 2023",
    },

    {
      id: 8,
      title:
        "Students of IIIrd Sem CSD Participated and Exhibited Their Projects @JVTM on Feb 19th and 20th 2024.",
      image: csdLabImage,
      alt: "CSD students exhibited their projects at JVTM",
    },
  ],
};


export const csdEventsData: DepartmentEventsData = {
  title: "CSD Events",
  newsletterTitle: "CSD Newsletter",

  events: [
    {
      id: 1,
      title: "INTERNAL IDEATHON",
      image: internalIdeathonImage,
      alt: "INTERNAL IDEATHON",
    },
    {
      id: 2,
      title: "GTTC Industrial Visit as a part of IDT - ODD Semester 2026-27",
      image: gttcImage,
      alt: "GTTC Industrial Visit as a part of IDT - ODD Semester 2026-27",
    },
    {
      id: 3,
      title: "Exploring Network Traffic: A Hands-On Wireshark & Traceroute Session",
      image: networkTrafficImage,
      alt: "Exploring Network Traffic: A Hands-On Wireshark & Traceroute Session",
    },
    {
      id: 4,
      title: "Build Your First Deep Learning Model: From Data to Prediction",
      image: deepLearningImage,
      alt: "Build Your First Deep Learning Model: From Data to Prediction",
    },
    {
      id: 5,
      title: "Microsoft RPA Automation & AI Agents",
      image: rpaAiImage,
      alt: "Microsoft RPA Automation & AI Agents",
    },
    {
      id: 6,
      title: "VIDYUT HACKATHON",
      image: event1Image,
      alt: "VIDYUT HACKATHON",
    },
    {
      id: 7,
      title: "Linux Unleashed – Practical Session",
      image: event2Image,
      alt: "Linux Unleashed – Practical Session",
    },
    {
      id: 8,
      title:
        "Unleashing the Power of R: A Journey into Data Science and Statistical Computing",
      image: event3Image,
      alt: "Unleashing the Power of R",
    },
    {
      id: 9,
      title: "Accelerate Growth with DevOps Efficiency",
      image: event4Image,
      alt: "Accelerate Growth with DevOps Efficiency",
    },
    {
      id: 10,
      title:
        "Generative AI: Hands-on Learning from Concepts to Applications",
      image: event5Image,
      alt: "Generative AI: Hands-on Learning from Concepts to Applications",
    },
  ],

  newsletters: [
    {
      id: 1,
      title: "CSD Newsletter Vol 1",
      link: "https://drive.google.com/file/d/14WjPArgSUQY-D_TBVfDTG8zulbOFsK-o/view",
    },
    {
      id: 2,
      title: "CSD Newsletter Vol 2",
      link: "https://drive.google.com/file/d/1Rz7mg0lUcicyF3pVlgxg6-orBC5qivRN/view",
    },
  ],
};

const csdDepartment: UGDepartmentData = {
  slug: "csd",
  banner: {
    image: csdBannerImage,
    title: "CSD Department",
    slides: [{ image: csdBannerImage1, alt: "CSD department banner" }],

  },
  tabs: departmentTabs,
  hodMessage,
  aboutDepartment,
  careerOpportunities,
  infrastructureFaculty,
  visionMission,
  facultyMembers,
  facultyProfiles: csdFacultyProfiles,
  technicalFacultyMembers,
  achievementData,
  eventsData: csdEventsData,
};

export default csdDepartment;
