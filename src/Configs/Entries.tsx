import type { JSX } from 'react';
import chefClaude from '../Assets/chef-claude.png';

export interface EntryConfig {
  id: string;
  title: string;
  description: JSX.Element;
  image: string;
  url: string;
}

export const entries: EntryConfig[] = [
    {
        id: "portfolio",
        title: "Portfolio - React | Typescript | Bootstrap",
        description: <p>You're looking at it! This project is a showcase of my work while combining one of my favorite activities <em>star-gazing</em>!</p>,
        image: chefClaude,
        url: "https://github.com/EmersonFras/Portfolio",
    },
    {
        id: "signals",
        title: "Nun-Signals - React | Typescript",
        description: <p>Used Here</p>,
        image: chefClaude,
        url: "https://github.com/EmersonFras/Nun-Signals",
    },
];