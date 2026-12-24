import { FC } from 'react';
import { Box, styled } from '@mui/material';
import Image, { StaticImageData } from 'next/image';

interface IProjectPictureProps {
  [key: string]: unknown;
  title: string;
  projectImage: StaticImageData;
}

const StyledProjectPicture = styled(Box)(() => ({
  border: '1px solid #cdcdcd',
  lineHeight: 0,
  '& img': {
    width: '100%',
    height: 'auto'
  }
}));

const ProjectPicture: FC<IProjectPictureProps> = ({ title, projectImage }) => {
  return (
    <StyledProjectPicture>
      <Image
        src={projectImage}
        alt={`Скриншот проекта ${title}`}
        sizes="(max-width: 600px) 100vw, 400px"
      />
    </StyledProjectPicture>
  );
};

export default ProjectPicture;
