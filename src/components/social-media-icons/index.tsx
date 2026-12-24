import { FC } from 'react';
import { Box, BoxProps, styled } from '@mui/material';
import { motion } from 'framer-motion';

import { SOCIALMEDIA } from '@/utils/constants/social-media';
import { Card } from '@/components/UI';

interface ISocialMediaIcons extends BoxProps {
  [key: string]: unknown;
}

const StyledSocialMediaIcons = styled(Box)(() => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '.5rem',
  padding: '1rem 0'
}));

const StyledCard = styled(Card)(() => ({
  width: '60px',
  height: '65px',
  cursor: 'pointer'
}));

const SocialMediaIcons: FC<ISocialMediaIcons> = (props) => {
  return (
    <StyledSocialMediaIcons {...props}>
      {SOCIALMEDIA.map(({ SOCIALICON, id, to, label }, index) => (
        <a
          href={to}
          key={id}
          aria-label={label}
          {...(to.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          <motion.div
            initial={{ x: 100 * index }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: index * 0.3 }}
          >
            <StyledCard title={label}>
              <SOCIALICON aria-hidden="true" />
            </StyledCard>
          </motion.div>
        </a>
      ))}
    </StyledSocialMediaIcons>
  );
};

export default SocialMediaIcons;
