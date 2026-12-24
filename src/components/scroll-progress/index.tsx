import { FC, useEffect, useState } from 'react';
import { Box, styled } from '@mui/material';

interface IScrollProgessProps {
  [key: string]: unknown;
}

const StyledScrollProgress = styled(Box)(() => ({
  color: 'white',
  height: '10px',
  background: 'red',
  position: 'fixed',
  zIndex: 100000
}));

const ScrollProgress: FC<IScrollProgessProps> = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

      setProgress(maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0);
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return <StyledScrollProgress aria-hidden="true" style={{ width: `${progress}%` }} />;
};

export default ScrollProgress;
