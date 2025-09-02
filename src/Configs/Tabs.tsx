import type { JSX } from 'react';
import { entries } from "./Entries";
import chefClaude from '../Assets/chef-claude.png';

export interface TabConfig {
  id: string;
  title: string;
  description: JSX.Element;
  icon: string;
}

const projectEntries: JSX.Element[] = [];
entries.forEach((entry) => {
    projectEntries.push(
        <a key={entry.id} className="text-decoration-none text-white" target="_blank" rel="noopener noreferrer" href={entry.url}>
            <div className="hover p-3 rounded-3">
                <h6>{entry.title}</h6>
                {entry.description}
            </div>
        </a>
    )
})

export const tabs: TabConfig[] = [
  {
    id: "about",
    title: "About Me",
    description: <p>Learn more about my background and experience.</p>,
    icon: chefClaude,
  },
  {
    id: "projects",
    title: "Projects",
    description: <>{projectEntries}</>,
    icon: chefClaude,
  },
  {
    id: "contact",
    title: "Contact",
    description: <p>Get in touch with me.</p>,
    icon: chefClaude,
  },
];