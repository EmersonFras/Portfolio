import type { JSX } from 'react';
import ProjectList from '../Components/ProjectList';
import ExperienceList from '../Components/ExperienceList';
import CourseList from '../Components/CourseList';
import experienceLogo from '../Assets/experience-logo.png';
import projectLogo from '../Assets/project-logo.png';
import courseLogo from '../Assets/course-logo.png';

export interface TabConfig {
  id: string;
  title: string;
  description: JSX.Element;
  icon: string;
}

export const tabs: TabConfig[] = [
    {
        id: "experience",
        title: "Experience",
        description: <ExperienceList />,
        icon: experienceLogo,
    },
    {
        id: "projects",
        title: "Projects",
        description: <ProjectList />,
        icon: projectLogo,
    },
    {
        id: "courses",
        title: "Courses",
        description: <CourseList />,
        icon: courseLogo,
    },
];