import { FC } from 'react';
import { Box, Typography, styled } from '@mui/material';
import { motion } from 'framer-motion';

interface IHeadlineTitleProps {
  [key: string]: unknown;
}

const StyledHeadlineTitle = styled(Box)(() => ({}));

const HeadlineTitle: FC<IHeadlineTitleProps> = () => {
  return (
    <StyledHeadlineTitle>
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <Typography variant="h4" component="h2">
          My Skills
        </Typography>
      </motion.div>
      <Typography variant="subtitle1" component="p">
        Навыки и технологии, которые я использую при разработке проектов
      </Typography>
    </StyledHeadlineTitle>
  );
};

export default HeadlineTitle;
