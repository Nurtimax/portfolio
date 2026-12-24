import { StaticImageData } from 'next/image';
import { FC, SVGProps } from 'react';

interface IProjects {
  id: string;
  title: string;
  description: string[];
  projectImage: StaticImageData;
  links: IProjectsLinks[];
}

export type ProjectLinkType = 'demo' | 'github' | 'figma';

export interface IProjectsLinks {
  id: string;
  link: string;
  type: ProjectLinkType;
  ICON: FC<SVGProps<SVGSVGElement>>;
}

export default IProjects;
