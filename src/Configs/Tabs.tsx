import type { JSX } from 'react';
import chefClaude from '../Assets/chef-claude.png';

export interface TabConfig {
  id: string;
  title: string;
  description: JSX.Element;
  icon: string;
}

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
    description: <p>Explore my portfolio projects.</p>,
    icon: chefClaude,
  },
  {
    id: "contact",
    title: "Contact",
    description: <p>Get in touch with me.</p>,
    icon: chefClaude,
  },
];