import { FC, useEffect } from 'react';
import { Box, styled } from '@mui/material';

import MainLayout from './main';
import LayoutHead from './LayoutHead';

import { useAppDispatch } from '@/hook/react-redux';
import { actionLandingPositionSlice } from '@/store/slices/landing-position';
import { PAGES, PagesTitles } from '@/utils/constants/pages';

const SECTIONS: PagesTitles[] = [
  PAGES.HOME,
  PAGES.ABOUT,
  PAGES.MY_SKILLS,
  PAGES.SERVICES,
  PAGES.PROJECTS,
  PAGES.CONTACT
];

// Section anchors are scrolled to with a -70px offset because of the fixed header
const ACTIVE_SECTION_OFFSET = 80;

const StyledLayout = styled(Box)(() => ({
  color: 'white',
  width: '100%'
}));

const Layout: FC = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    let frame = 0;
    let current: PagesTitles | null = null;

    const update = () => {
      frame = 0;

      const isAtBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      let next: PagesTitles = PAGES.HOME;

      SECTIONS.forEach((id) => {
        const element = document.getElementById(id);

        if (element && element.getBoundingClientRect().top <= ACTIVE_SECTION_OFFSET) {
          next = id;
        }
      });

      if (isAtBottom) {
        next = PAGES.CONTACT;
      }

      if (next !== current) {
        current = next;
        dispatch(actionLandingPositionSlice.changePosition(next));
      }
    };

    const handleScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    update();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.cancelAnimationFrame(frame);
    };
  }, [dispatch]);

  return (
    <StyledLayout>
      <LayoutHead />
      <MainLayout />
    </StyledLayout>
  );
};

export default Layout;
