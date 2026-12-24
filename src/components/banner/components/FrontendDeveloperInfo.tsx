import { FC } from 'react';
import { Box, Typography, styled } from '@mui/material';
import { motion } from 'framer-motion';

const StyledFrontendDeveloperInfo = styled(Box)(() => ({}));

const FrontendDeveloperInfo: FC = () => {
  return (
    <StyledFrontendDeveloperInfo>
      <motion.div
        initial={{ x: -300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <Typography component="p" variant="h5">
          Frontend Developer
        </Typography>
        <Typography component="p" variant="subtitle1">
          Frontend-разработчик, специализирующийся на React, Next.js и TypeScript.
        </Typography>
      </motion.div>
    </StyledFrontendDeveloperInfo>
  );
};

export default FrontendDeveloperInfo;
