import { FC } from 'react';
import { Box, Typography, styled } from '@mui/material';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

import { IGithubProject } from '@/types';

type IGithubProjectsItemProps = Omit<IGithubProject, 'id'>;

const StyledGithubProjectsItem = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '.75rem',
  minWidth: 0,
  padding: '1rem',
  border: '1px solid #cdcdcd',
  borderRadius: '3px',
  transition: 'background .2s, border-color .2s',
  '&:hover': {
    background: '#ffffff14',
    borderColor: 'red'
  },
  '& .project__title': {
    color: 'red',
    fontSize: '1.25rem',
    fontWeight: 600,
    lineHeight: 1.3,
    overflowWrap: 'anywhere'
  },
  '& .project__description': {
    flexGrow: 1
  },
  '& .project__stack': {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '.35rem',
    margin: 0,
    padding: 0,
    listStyle: 'none'
  },
  '& .project__stack li': {
    padding: '.1rem .55rem',
    border: '1px solid #ffffff4d',
    borderRadius: '999px',
    fontSize: '.75rem',
    lineHeight: 1.6,
    color: '#cdcdcd'
  },
  '& .project__links': {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1.25rem'
  },
  '& .project__link': {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '.4rem',
    padding: '.25rem 0',
    color: 'white',
    fontWeight: 600,
    textDecoration: 'none',
    '&:hover, &:focus-visible': {
      color: 'red'
    }
  }
}));

const GithubProjectsItem: FC<IGithubProjectsItemProps> = ({
  title,
  description,
  stack,
  github,
  demo
}) => {
  return (
    <StyledGithubProjectsItem component="li">
      <Typography className="project__title" component="h4">
        {title}
      </Typography>
      <Typography className="project__description" variant="body2">
        {description}
      </Typography>
      <ul className="project__stack" aria-label="Технологии">
        {stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="project__links">
        <a
          className="project__link"
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${title}: код на GitHub`}
        >
          <FiGithub aria-hidden="true" />
          GitHub
        </a>
        {demo && (
          <a
            className="project__link"
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title}: демо`}
          >
            <FiExternalLink aria-hidden="true" />
            Демо
          </a>
        )}
      </div>
    </StyledGithubProjectsItem>
  );
};

export default GithubProjectsItem;
