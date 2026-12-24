import { FC } from 'react';
import { Typography, styled } from '@mui/material';

const StyledAboutMe = styled(Typography)(() => ({
  alignSelf: 'flex-end'
})) as typeof Typography;

const AboutMe: FC = () => {
  return (
    <StyledAboutMe variant="h4" component="h2">
      About Me
    </StyledAboutMe>
  );
};

export default AboutMe;
