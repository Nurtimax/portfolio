import { FC } from 'react';
import { Box, styled } from '@mui/material';

import MobileMenuList from '../../menu-list';

import MenuList from './MenuList';

import { MENULISTS } from '@/utils/constants/menu-list';

const StyledNavigationMenu = styled(Box)(() => ({
  color: '#f5f5f5',
  width: '100%',
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center'
}));

const NavigationMenu: FC = () => {
  return (
    <StyledNavigationMenu>
      <MenuList />
      <MobileMenuList lists={MENULISTS} isMobile />
    </StyledNavigationMenu>
  );
};

export default NavigationMenu;
