import { FC } from 'react';
import { Box, CssBaseline, Toolbar, styled } from '@mui/material';
import { Element } from 'react-scroll';

import Header from './header';
import Banner from './banner';

import { PAGES } from '@/utils/constants/pages';
import { ScrollProgress } from '@/components';

const StyledLayoutHead = styled(Box)(() => ({}));

const LayoutHead: FC = () => {
  return (
    <StyledLayoutHead>
      <CssBaseline />
      <Element name={PAGES.HOME} id={PAGES.HOME} />
      <Header />
      <Toolbar />
      <ScrollProgress />
      <Banner />
    </StyledLayoutHead>
  );
};

export default LayoutHead;
