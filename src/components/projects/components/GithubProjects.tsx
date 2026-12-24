import { FC, useState } from 'react';
import { Box, Button, Typography, styled } from '@mui/material';
import { FiGithub } from 'react-icons/fi';

import GithubProjectsItem from './GithubProjectsItem';

import { GITHUB_PROJECTS } from '@/utils/constants';
import { GITHUB_REPOSITORIES_URL } from '@/utils/constants/github-projects';

const INITIAL_VISIBLE_COUNT = 6;

const StyledGithubProjects = styled(Box)(({ theme }) => ({
  padding: '2rem 0 3rem',
  '& .github-projects__list': {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: '1rem',
    margin: 0,
    padding: '1.5rem 0',
    listStyle: 'none',
    [theme.breakpoints.down('md')]: {
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))'
    },
    [theme.breakpoints.down('sm')]: {
      gridTemplateColumns: 'minmax(0, 1fr)'
    }
  },
  '& .github-projects__actions': {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1rem'
  }
}));

const GithubProjects: FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const hasHiddenProjects = GITHUB_PROJECTS.length > INITIAL_VISIBLE_COUNT;
  const visibleProjects = isExpanded
    ? GITHUB_PROJECTS
    : GITHUB_PROJECTS.slice(0, INITIAL_VISIBLE_COUNT);

  return (
    <StyledGithubProjects>
      <Typography variant="h5" component="h3">
        Другие проекты на GitHub
      </Typography>
      <Typography variant="subtitle1">Открытые репозитории: исходный код и демо</Typography>
      <ul className="github-projects__list" id="github-projects-list">
        {visibleProjects.map(({ id, ...project }) => (
          <GithubProjectsItem key={id} {...project} />
        ))}
      </ul>
      <div className="github-projects__actions">
        {hasHiddenProjects && (
          <Button
            variant="contained"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            aria-controls="github-projects-list"
          >
            {isExpanded ? 'Свернуть' : `Показать все (${GITHUB_PROJECTS.length})`}
          </Button>
        )}
        <Button
          variant="outlined"
          color="inherit"
          href={GITHUB_REPOSITORIES_URL}
          target="_blank"
          rel="noopener noreferrer"
          startIcon={<FiGithub aria-hidden="true" />}
        >
          Все репозитории на GitHub
        </Button>
      </div>
    </StyledGithubProjects>
  );
};

export default GithubProjects;
