import careerImage from "../../assets/images/csedepartment/career-opportunities.jpg";

import aidsBannerImage from "../../assets/images/aidsdepartment/aids-banner.png";
import aidsBanner1 from "../../assets/images/aidsdepartment/aids-banner1.jpg";
import ashwiniR from "../../assets/images/aidsdepartment/aidsFaculty/ashwini-aids.jpg";
import drChandiniAG from "../../assets/images/aidsdepartment/aidsFaculty/chandini-aids.jpg";
import manjunathaEC from "../../assets/images/aidsdepartment/aidsFaculty/manjunath-aids.jpg";
import sushmaM from "../../assets/images/aidsdepartment/aidsFaculty/sushma-aids.jpg";
import sindhuG from "../../assets/images/aidsdepartment/aidsFaculty/sindhu-aids.jpg";
import mrsMamatha from "../../assets/images/aidsdepartment/aidsFaculty/mamatha-aids.jpg";
import padma from "../../assets/images/aidsdepartment/aidsFaculty/padma-aids.jpg";
import hod from "../../assets/images/aidsdepartment/aidsFaculty/Parvathi.jpg";
import event1Image from "../../assets/images/aidsdepartment/AI-DS-EVENTS/AI-DS-EVENT-1.jpeg";
import event2Image from "../../assets/images/aidsdepartment/AI-DS-EVENTS/AI-DS-EVENT-2.jpeg";
import event3Image from "../../assets/images/aidsdepartment/AI-DS-EVENTS/AI-DS-EVENT-3.jpeg";
import event4Image from "../../assets/images/aidsdepartment/AI-DS-EVENTS/AI-DS-EVENT-4.jpeg";
import event5Image from "../../assets/images/aidsdepartment/AI-DS-EVENTS/AI-DS-EVENT-5.jpeg";
import event6Image from "../../assets/images/aidsdepartment/AI-DS-EVENTS/AI-DS-EVENT-6.jpeg";
import event7Image from "../../assets/images/aidsdepartment/AI-DS-EVENTS/AI-DS-EVENT-7.jpeg";
import event8Image from "../../assets/images/aidsdepartment/AI-DS-EVENTS/AI-DS-EVENT-8.jpeg";
import event9Image from "../../assets/images/aidsdepartment/AI-DS-EVENTS/AI-DS-EVENT-9.jpeg";
import event10Image from "../../assets/images/aidsdepartment/AI-DS-EVENTS/AI-DS-EVENT-10.jpeg";
import event11Image from "../../assets/images/aidsdepartment/AI-DS-EVENTS/AI-DS-EVENT-11.jpg";
import event12Image from "../../assets/images/aidsdepartment/AI-DS-EVENTS/AI-DS-EVENT-12.jpeg";
import event13Image from "../../assets/images/aidsdepartment/AI-DS-EVENTS/AI-DS-EVENT-13.jpeg";
import event14Image from "../../assets/images/aidsdepartment/AI-DS-EVENTS/AI-DS-EVENT-14.jpeg";
import event15Image from "../../assets/images/aidsdepartment/AI-DS-EVENTS/AI-DS-EVENT-15.jpeg";
import event16Image from "../../assets/images/aidsdepartment/AI-DS-EVENTS/AI-DS-EVENT-16.jpeg";
import event17Image from "../../assets/images/aidsdepartment/AI-DS-EVENTS/AI-DS-EVENT-17.jpeg";
import event18Image from "../../assets/images/aidsdepartment/AI-DS-EVENTS/AI-DS-EVENT-18.jpeg";
import event19Image from "../../assets/images/aidsdepartment/AI-DS-EVENTS/AI-DS-EVENT-19.jpeg";
import cProgramming from "../../assets/images/aidsdepartment/AI-DS-EVENTS/cProgramming.jpeg";
import statisticalML from "../../assets/images/aidsdepartment/AI-DS-EVENTS/statisticalML.jpeg";
import deepLearning from "../../assets/images/aidsdepartment/AI-DS-EVENTS/deepLearning.jpeg";
import placementPrep from "../../assets/images/aidsdepartment/AI-DS-EVENTS/placement-prep.jpeg";
import levarage from "../../assets/images/aidsdepartment/AI-DS-EVENTS/levragingAitools.jpeg";
import gttc from "../../assets/images/aidsdepartment/AI-DS-EVENTS/gttc-2026-27.jpeg";
import mathExaminationImage from "../../assets/images/aidsdepartment/AI-DS-ACHIEVEMENTS/Math-examination-1.png";
import missKhushiImage from "../../assets/images/aidsdepartment/AI-DS-ACHIEVEMENTS/Miss-Khushi.png";
import debateKarnatakaImage from "../../assets/images/aidsdepartment/AI-DS-ACHIEVEMENTS/Debate-Competition-2nd.png";
import rangoliKarnatakaImage from "../../assets/images/aidsdepartment/AI-DS-ACHIEVEMENTS/Rangoli-Competition-BGSCET.png";
import kabbadiImage from "../../assets/images/aidsdepartment/AI-DS-ACHIEVEMENTS/Kabbadi-Competition.png";
import relayImage from "../../assets/images/aidsdepartment/AI-DS-ACHIEVEMENTS/relay-Competition.png";
import janaPadaImage from "../../assets/images/aidsdepartment/AI-DS-ACHIEVEMENTS/Jana-Pada-Group-Dance.png";
import groupDanceImage from "../../assets/images/aidsdepartment/AI-DS-ACHIEVEMENTS/Group-Dance-Competition.png";
import aidsFacultyProfiles from "./facultyProfileData/aidsFacProfiles";
import rangoliEventManiaImage from "../../assets/images/aidsdepartment/AI-DS-ACHIEVEMENTS/Rangoli-Competition-1st-eventmania.png";
import debateEventManiaImage from "../../assets/images/aidsdepartment/AI-DS-ACHIEVEMENTS/Debate-Competition-event-mania.png";
import soloWesternDanceImage from "../../assets/images/aidsdepartment/AI-DS-ACHIEVEMENTS/Solo-Western-Dance-Compt-1.png";
import niveditha from "../../assets/images/aidsdepartment/AI-DS-TECHFACULTY/Niveditha.jpeg";
import sindu from "../../assets/images/aidsdepartment/AI-DS-TECHFACULTY/Sindhu.jpg";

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

  name: "Dr. Parvathi C",

  designation: [
    "Professor and HOD",
    "Department of AI & DS",
    "Watch on YouTube",
  ],

  description: `Welcome to the Department of Artificial Intelligence and Data Science (AI&DS) at BGSCET!!

AI&DS represents an emerging field of study, characterized by its application of scientific methodologies to tackle complex challenges. Over the past decade, AI&DS has burgeoned into a distinct discipline within Computer Engineering, precipitating a transformative shift across industries, academia, and research spheres. Through the empowerment of machine learning, AI&DS is reshaping our world at an unprecedented pace.

Our curriculum is meticulously crafted to furnish students with the requisite skills for data analysis, interpretation, and visualization across diverse formats. By integrating principles of statistics, computing, artificial intelligence, and data science, we equip our students with the latest tools and technologies to enhance efficiency and amplify human capabilities. The profound advancements in AI&DS have left an indelible mark on sectors spanning FinTech, AgriTech, Healthcare, Education, Manufacturing, and Retail

Within our department, we embark on a multitude of significant projects encompassing Internet of Things (IoT), Drones, Cloud Computing, Artificial Intelligence, Networking, and Machine Learning. Our faculty comprises dynamic individuals driven by a passion for education, with a significant proportion holding Ph.D. credentials. Committed to delivering the highest caliber of technical education, many of our faculty members have showcased their research on esteemed platforms worldwide. Additionally, our faculty boasts certifications across various domains within Computer Science & Engineering.

Facilitating robust student engagement lies at the core of our departmental ethos. Through regular interactions, annual educational excursions, and a responsive feedback mechanism, we ensure an enriching educational experience for all. We frequently host distinguished visitors from around the globe for collaborative research endeavors and academic discourse. Moreover, our department organizes workshops and seminars conducted by experts and researchers, offering students invaluable insights into contemporary technologies.

In line with our commitment to excellence, we have recently forged partnerships with AiVolved and CyberDiplomat Pvt. Technologies Co., Ltd., aimed at providing comprehensive training, certification, and placement support to our students. These initiatives, coupled with our unwavering dedication, continue to position our department as the preferred choice for prospective students seeking admission to BGSCET.

As we endeavor to uphold the vision upon which our department was founded, we take pride in nurturing students who are diligent, pragmatic, and adept at navigating diverse work environments. I extend a warm invitation to you to join us on our journey toward establishing a world-class Center of Excellence in education, training, and research. Come, be a part of our endeavor to shape the future of AI&DS. Welcome aboard!` 
};


export const aboutDepartment: AboutDepartment = {
  title: "About AI & DS",

  description: `The department of Artificial Intelligence and Data Science (AI&DS) is established during the academic year 2022-23 with an intake of 60.
The course integrates the principles of Computer Science with Data Science and provides students with a strong foundation in machine learning, deep learning, statistics, visualization, predictive analytics, and intuitive design thinking. The department aims to create professionals who can build data-driven solutions, interpret complex information, and apply intelligent systems across various domains.

<strong>Artificial Intelligence</strong> is a human-like intelligence provided to machines where machines act and think as humanly & solve problems faster than humans. Speech recognition, translation tools, etc., are the building areas of AI.
<strong>Artificial Intelligence</strong> is the implementation of a predictive model to forecast future events and trends, Automation of the process & uses machine learning techniques.
<strong>Data Science</strong> is a subset of Artificial Intelligence. Data science is a collection of data to analyze and make a decision. It uses scientific methods, processes, algorithms, and insights from many structural and unstructured data.
<strong>Data Science</strong> is a detailed process that mainly involves pre-processing analysis, visualization, and prediction with a high degree of scientific processing & extensive tools will be used to process the data uses the technique of data analysis and data analytics.`
};


export const careerOpportunities: CareerOpportunities = {
  title: "Career Opportunities",

  description:
    `AI&DS are amongst the hottest fields of the 21st century that will impact all segments of daily life by 2025, from transport and logistics to healthcare and customer service. Immense employment opportunities available for AI&DS engineers & have significantly increased worldwide in the past couple of years, with demand easily outstripping supply in the field of.`,
  image: careerImage,

  opportunities: [
    "Data Analyst",
  "Product Analyst",
  "Big Data Engineer",
  "BI Analyst",
  "Data Scientist",
  "Data Journalist",
  "Chief Strategy & Analytics Officer",
  "Strategic Data Analytics Analyst",
  "Data Architect",
  "Data Visualizer",
  "DM Architect",
  ],
};


export const infrastructureFaculty: InfrastructureFaculty = {
  title: "Infrastructure & Faculty",

  description:
    `You will learn how to design, create and implement AI&DS based software solutions to solve actual business problems. This course helps to explore concepts such as AI, Data Analytics, Data visualization, Machine Learning, Deep Learning, semantic web and social network analytics, Blockchain Technologies, and Data Security and Privacy.

AI&DS department provides opportunities for the students to participate in Project showcase, Hackathons, Ideathons, Competitions, Startup & Entrepreneurial activities, Social activities etc.,

The AI&DS department will have the best infrastructure with the latest high-end computing facilities to cater the academic needs of the VTU prescribed syllabus and provide a real-time experience to the students. The department will have renowned faculty members with long academic experience and experts from industries in India and abroad.`
};


export const visionMission: DepartmentVisionMission = {
  vision: {
    title: "Vision",

    description:
      "To nurture innovative minds for academic excellence with emphasis on in-depth technical knowledge for creating a value-based sustainable society"
  },

  mission: {
    title: "Mission",

    points: [
      "1: Developing practically trained skilled professionals to meet the demands of the corporate world",
      "2: Creating an ecosystem of academic excellence through the best teaching-learning methods.",
        "3: Grooming professionals with high ethical values and ability to solve real-life problems",
    ],
  },
};


export const facultyMembers: FacultyMember[] = [
  {
    id: 1,
    image: hod,
    name: "Dr.Parvathi C",
    designation: "Professor and HOD",
    profileId: "dr-parvathi-c",
  },
{
  id: 2,
  image: mrsMamatha,
  name: "Prof. Mamatha Jadhav V",
  designation: "Assistant Professor",
  profileId: "mamatha-jadhav-v",
},
{
  id: 3,
  image: sindhuG,
  name: "Prof. SINDHU.G",
  designation: "Assistant Professor",
  profileId: "sindhu-g",
},
{
  id: 4,
  image: sushmaM,
  name: "Prof. SUSHMA M",
  designation: "Assistant Professor",
  profileId: "sushma-m",
},
{
  id: 5,
  image: manjunathaEC,
  name: "Prof. MANJUNATHA E C",
  designation: "Assistant Professor",
  profileId: "manjunatha-e-c",
},
{
  id: 6,
  image: drChandiniAG,
  name: "Dr. Chandini A G",
  designation: "Assistant Professor",
  profileId: "dr-chandini-a-g",
},
{
  id: 7,
  image: ashwiniR,
  name: "Prof. ASHWINI R",
  designation: "Assistant Professor",
  profileId: "ashwini-r",
},
{
  id: 8,
  image: padma,
  name: "Prof. Padma K Ramakrishna",
  designation: "Assistant Professor",
  profileId: "padma-karekere-ramakrishna",
},
];


export const technicalFacultyMembers: FacultyMember[] = [
  {
    id: 1,
    image: sindu,
    name: "Ms Sindhu",
    designation: "Programmer",
    profileId: "ms-sindhu",
  },

  {
    id: 2,
    image: niveditha,
    name: "Niveditha P R",
    designation: "SDC",
    profileId: "niveditha-p-r",
  },
];


export const achievementData: AchievementSectionData = {
  title: "Student Success Stories",

  achievements: [
    {
      id: 1,
      title:
        "Students from department of AI&DS exhibited their extraordinary talent & achieved a perfect score of 100 in the VTU Math examination.",
      image: mathExaminationImage,
      alt: "AI&DS Students VTU Math Examination",
    },
    {
      id: 2,
      title:
        "Miss Khushi C R topped in the class in 2nd semester with a score of 87%. Your dedication, hard work, and outstanding performance has earned you this well-deserved honor.",
      image: missKhushiImage,
      alt: "Miss Khushi C R Achievement",
    },
    {
      id: 3,
      title:
        "One of our AI&DS student has secured 2nd Place in the Debate Competition conducted by BGSCET on the occasion of Karnataka Rajyostava on Nov 01st 2023.",
      image: debateKarnatakaImage,
      alt: "AI&DS Debate Competition Achievement",
    },
    {
      id: 4,
      title:
        "One of our AI&DS students secured 2nd place in the Rangoli Competition conducted by BGSCET on the occasion Karnataka Rajyostava on Nov 01st 2023.",
      image: rangoliKarnatakaImage,
      alt: "AI&DS Rangoli Competition Achievement",
    },
    {
      id: 5,
      title:
        "Students from department of AI&DS, secured 1st Place in the Department level Kabbadi Competition conducted by BGSCET on the occasion of Annual Sports Meet.",
      image: kabbadiImage,
      alt: "AI&DS Kabbadi Competition Achievement",
    },
    {
      id: 6,
      title:
        "One of our AI&DS students has secured 1st place in 200m race and 2nd place in the relay Competition conducted by BGSCET on the occasion of Annual Sports Meet.",
      image: relayImage,
      alt: "AI&DS Relay Competition Achievement",
    },
    {
      id: 7,
      title:
        "Students from department of AI&DS, have secured 1st Place in the Jana Pada Group Dance Competition at Intercollege level on the occasion of Sambrama-2023 Organized by SJCIT, Chikkaballapura District.",
      image: janaPadaImage,
      alt: "AI&DS Jana Pada Group Dance Achievement",
    },
    {
      id: 8,
      title:
        "Students from department of AI&DS secured 3rd place in the Group Dance Competition conducted by BGSCET on the occasion of Event Mania.",
      image: groupDanceImage,
      alt: "AI&DS Group Dance Competition Achievement",
    },
    {
      id: 9,
      title:
        "Our AI&DS student secured 1st place in the Rangoli Competition conducted by BGSCET on the occasion of Event Mania.",
      image: rangoliEventManiaImage,
      alt: "AI&DS Event Mania Rangoli Competition",
    },
    {
      id: 10,
      title:
        "Students from department of AI&DS secured 1st Place in the Debate Competition conducted by BGSCET on the occasion of Event Mania.",
      image: debateEventManiaImage,
      alt: "AI&DS Event Mania Debate Competition",
    },
    {
      id: 11,
      title:
        "Our students secured 1st and 2nd place in Solo Western Dance Competition conducted by BGSCET on the occasion of Event Mania.",
      image: soloWesternDanceImage,
      alt: "AI&DS Solo Western Dance Competition",
    },
  ],
};


export const aidsEventsData: DepartmentEventsData = {
  title: "AI & DS Events",
  newsletterTitle: "AI & DS Newsletter",

  events: [
    {
      id: 1,
      title: "PLACEMENT PREP: INSIGHTS FROM SENIORS",
      image: placementPrep,
      alt: "PLACEMENT PREP: INSIGHTS FROM SENIORS",
    },
    {
      id: 2,
      title: "GTTC Industrial Visit for I Year AI&DS Students as a part of IDT - ODD Semester 2026-27",
      image: gttc,
      alt: "GTTC Industrial Visit for I Year AI&DS Students as a part of IDT - ODD Semester 2026-27",
    },
    {
      id: 3,
      title: "Leveraging AI Tools to Build Websites",
      image: levarage,
      alt: "Leveraging AI Tools to Build Websites",
    },
    {
      id: 4,
      title: "C Programming Practical Projects Demonstrating C in Action",
      image: cProgramming,
      alt: "C Programming Practical Projects Demonstrating C in Action",
    },
    {
      id: 5,
      title: "Statistical Machine Learning: An Applied Hands-On Approach",
      image: statisticalML,
      alt: "Statistical Machine Learning: An Applied Hands-On Approach",
    },
    {
      id: 6,
      title: "Deep Learning: From Concepts to Practical Applications",
      image: deepLearning,
      alt: "Deep Learning: From Concepts to Practical Applications",
    },
    {
      id: 7,
      title: "AI Techniques and Implementation Using Python",
      image: event1Image,
      alt: "AI Techniques and Implementation Using Python",
    },
    {
      id: 8,
      title:
        "Emerging AI Technologies: From Machine Learning to Generative AI",
      image: event2Image,
      alt: "Emerging AI Technologies: From Machine Learning to Generative AI",
    },
    {
      id: 9,
      title: "Bizotic AIDS",
      image: event3Image,
      alt: "Bizotic AIDS",
    },
    {
      id: 10,
      title: "Karnataka Kalarava",
      image: event4Image,
      alt: "Karnataka Kalarava",
    },
    {
      id: 11,
      title: "Java Workshop",
      image: event5Image,
      alt: "Java Workshop",
    },
    {
      id: 12,
      title: "AIGNITE 2025",
      image: event6Image,
      alt: "AIGNITE 2025",
    },
    {
      id: 13,
      title: "Awareness To Online Coding Platforms",
      image: event7Image,
      alt: "Awareness To Online Coding Platforms",
    },
    {
      id: 14,
      title: "Digital Wizard Quiz",
      image: event8Image,
      alt: "Digital Wizard Quiz",
    },
    {
      id: 15,
      title: "Bridge Core and Emerging Disciplines",
      image: event9Image,
      alt: "Bridge Core and Emerging Disciplines",
    },
    {
      id: 16,
      title: "GATE JAM 2026 Outreach Program by IISc Bangalore",
      image: event10Image,
      alt: "GATE JAM 2026 Outreach Program by IISc Bangalore",
    },
    {
      id: 17,
      title: "FDP Program – 25",
      image: event11Image,
      alt: "FDP Program – 25",
    },
    {
      id: 18,
      title: "Big Data Tools and Technologies",
      image: event12Image,
      alt: "Big Data Tools and Technologies",
    },
    {
      id: 19,
      title: "MERN Stack Workshop",
      image: event13Image,
      alt: "MERN Stack Workshop",
    },
    {
      id: 20,
      title: "Accelerate Growth with DevOps Efficiency",
      image: event14Image,
      alt: "Accelerate Growth with DevOps Efficiency",
    },
    {
      id: 21,
      title:
        "Generative AI: Hands on Learning from Concepts to Applications",
      image: event15Image,
      alt: "Generative AI: Hands on Learning from Concepts to Applications",
    },
    {
      id: 22,
      title: "Orientation Program for 3rd and 5th Sem",
      image: event16Image,
      alt: "Orientation Program for 3rd and 5th Sem",
    },
    {
      id: 23,
      title: "Code Sprint",
      image: event17Image,
      alt: "Code Sprint",
    },
    {
      id: 24,
      title: "Tech Kruthi",
      image: event18Image,
      alt: "Tech Kruthi",
    },
    {
      id: 25,
      title: "Kannada Rajyothsava",
      image: event19Image,
      alt: "Kannada Rajyothsava",
    },
  ],

  newsletters: [
    {
      id: 1,
      title: "AI & DS Newsletter Vol 1",
      link: "https://drive.google.com/file/d/1soo0ZcVL1vypRf9R4JsWkq8UvXybYVRf/view",
    },
    {
      id: 2,
      title: "AI & DS Newsletter Vol 2",
      link: "https://drive.google.com/file/d/1zBye_Rsvm2OFNlQHYdTA1B1PbZ4mv3yv/view",
    },
  ],
};

const aidsDepartment: UGDepartmentData = {
  slug: "aids",
  banner: {
    image: aidsBannerImage,
    title: "AI & DS Department",
    slides: [{ image: aidsBanner1 , alt: "AIDS department banner" }],
  },
  tabs: departmentTabs,
  hodMessage,
  aboutDepartment,
  careerOpportunities,
  infrastructureFaculty,
  visionMission,
  facultyMembers,
  facultyProfiles: aidsFacultyProfiles,
  technicalFacultyMembers,
  achievementData,
  eventsData: aidsEventsData,
};

export default aidsDepartment;
