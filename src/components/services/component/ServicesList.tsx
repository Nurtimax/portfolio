import { FC } from 'react';
import { Box, styled } from '@mui/material';

import ServicesItem from './ServicesItem';

import { SERVICES_CARD } from '@/utils/constants';

interface IServicesListProps {
  [key: string]: unknown;
}

const StyledServicesList = styled(Box)(({ theme }) => ({
  padding: '2rem 0',
  width: '100%',
  display: 'grid',
  gap: '20px',
  gridTemplateColumns: 'minmax(0, 1fr)',
  [theme.breakpoints.up('sm')]: {
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))'
  },
  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: '28px'
  }
}));

const ServicesList: FC<IServicesListProps> = () => {
  return (
    <StyledServicesList>
      {SERVICES_CARD.map((service) => (
        <ServicesItem key={service.id} ICON={service.ICON} title={service.title} />
      ))}
    </StyledServicesList>
  );
};

export default ServicesList;
