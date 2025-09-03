import type { JSX } from 'react';
import { projectEntries, experienceEntries, courseEntries  } from './Entries';
import experienceLogo from '../Assets/experience-logo.png';
import projectLogo from '../Assets/project-logo.png';
import courseLogo from '../Assets/course-logo.png';

export interface TabConfig {
  id: string;
  title: string;
  description: JSX.Element;
  icon: string;
}

const projectList: JSX.Element[] = [];
projectEntries.forEach((entry) => {
    projectList.push(
        <>
            <a key={entry.id} className="text-decoration-none" target="_blank" rel="noopener noreferrer" href={entry.url}>
                <div className="hover p-3 rounded-3 d-flex gap-4">
                    <img src={entry.image} style={{ maxWidth: 350, height: "auto" }}/>
                    <div>
                        <h5>{entry.title}</h5>
                        {entry.description}
                    </div>
                </div>
            </a>
            <hr />
        </>
    )
});

const experienceList: JSX.Element[] = [];
experienceEntries.forEach((entry) => {
    experienceList.push(
        <>
            <a key={entry.id} className="text-decoration-none" target="_blank" rel="noopener noreferrer" href={entry.url}>
                <div className="p-3 rounded-3 d-flex gap-4">
                    <div className="d-flex flex-row gap-3">
                        <div>
                            <h4 className="fw-bold text-primary">{entry.title}</h4>
                            <h6>{entry.subtitle}</h6>
                        </div>
                        {entry.description}
                    </div>
                </div>
            </a>
            <hr />
        </>
    )
});

const courseList: JSX.Element[] = []
courseEntries.forEach((entry) => {
    courseList.push(
            <>
            <a key={entry.id} className="text-decoration-none" target="_blank" rel="noopener noreferrer" href={entry.url}>
                <div className="hover p-3 rounded-3 d-flex gap-4">
                    <div>
                        <h5>{entry.title}</h5>
                        {entry.description}
                    </div>
                </div>
            </a>
            <hr />
        </>
    )
});

export const tabs: TabConfig[] = [
    {
        id: "experience",
        title: "Experience",
        description: <>{experienceList}</>,
        icon: experienceLogo,
    },
    {
        id: "projects",
        title: "Projects",
        description: <>{projectList}</>,
        icon: projectLogo,
    },
    {
        id: "courses",
        title: "Courses",
        description: <>{courseList}</>,
        icon: courseLogo,
    },
];