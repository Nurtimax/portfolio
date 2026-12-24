import { FC, ReactNode } from 'react';
import { Provider } from 'react-redux';
import { Box, styled } from '@mui/material';
import { ParallaxProvider } from 'react-scroll-parallax';

import { ThemeProvider } from '@/components/UI';
import { store } from '@/store';

interface IProvidersProps {
  children: ReactNode;
}

const StyledProviders = styled(Box)(() => ({
  width: '100%'
}));

const Providers: FC<IProvidersProps> = ({ children }) => {
  return (
    <StyledProviders>
      <ParallaxProvider>
        <Provider store={store}>
          <ThemeProvider>{children}</ThemeProvider>
        </Provider>
      </ParallaxProvider>
    </StyledProviders>
  );
};

export default Providers;
