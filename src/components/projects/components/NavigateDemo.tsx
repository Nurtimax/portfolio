import { FC } from 'react';
import { Box, styled } from '@mui/material';

import { Card } from '@/components/UI';
import { IProjectsLinks, ProjectLinkType } from '@/types/porjects';

interface INavigateDemoProps {
  [key: string]: unknown;
  title: string;
  links: IProjectsLinks[];
}

const LINK_LABELS: Record<ProjectLinkType, string> = {
  demo: 'Демо',
  github: 'Код на GitHub',
  figma: 'Макет в Figma'
};

const StyledNavigateDemo = styled(Box)(() => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '1rem',
  alignItems: 'center',
  '& .demo__link': {
    padding: '1rem 0',
    display: 'flex',
    alignItems: 'center',
    gap: '.4rem',
    fontWeight: '600',
    color: 'white',
    '& svg': {
      fontSize: '1rem',
      width: '60%',
      height: '60%'
    }
  },
  '& .demo__link:first-of-type svg': {
    width: '35%',
    height: '35%'
  }
}));

const StyledCard = styled(Card)(() => ({
  width: '60px',
  height: '65px',
  cursor: 'pointer'
}));

const NavigateDemo: FC<INavigateDemoProps> = ({ title, links }) => {
  return (
    <StyledNavigateDemo>
      {links.map((link) => (
        <a
          href={link.link}
          className="demo__link"
          key={link.id}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${title}: ${LINK_LABELS[link.type]}`}
          title={LINK_LABELS[link.type]}
        >
          <StyledCard>
            <link.ICON aria-hidden="true" />
          </StyledCard>
        </a>
      ))}
    </StyledNavigateDemo>
  );
};

export default NavigateDemo;
