import { FC } from 'react';
import { Box, styled } from '@mui/material';
import { StaticImageData } from 'next/image';

import ProjectPicture from './ProjectPicture';
import NavigateDemo from './NavigateDemo';

import { IProjectsLinks } from '@/types/porjects';

interface IProjectViewProps {
  [key: string]: unknown;
  title: string;
  projectImage: StaticImageData;
  links: IProjectsLinks[];
}

const StyledProjectView = styled(Box)(() => ({
  minWidth: 0
}));

const ProjectView: FC<IProjectViewProps> = ({ title, projectImage, links }) => {
  return (
    <StyledProjectView>
      <ProjectPicture title={title} projectImage={projectImage} />
      <NavigateDemo title={title} links={links} />
    </StyledProjectView>
  );
};

export default ProjectView;
