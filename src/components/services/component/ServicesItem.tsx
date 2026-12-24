import { FC, SVGProps } from 'react';
import { Box, BoxProps, Typography, styled } from '@mui/material';

interface IServicesItemProps extends BoxProps {
  title: string;
  ICON: FC<SVGProps<SVGSVGElement>>;
}

const StyledServicesItem = styled(Box)(() => ({
  border: '1px solid #cdcdcd',
  borderRadius: '3px',
  display: 'grid',
  gap: '1rem',
  padding: '1rem',
  width: '100%',
  minHeight: '200px',
  '&:hover': {
    background: '#ffffff2d'
  }
}));

const ServicesItem: FC<IServicesItemProps> = ({ title, ICON, ...props }) => {
  return (
    <StyledServicesItem {...props}>
      <ICON fontSize="5rem" style={{ justifySelf: 'center', color: 'white' }} aria-hidden="true" />
      <Typography variant="subtitle1" component="h3">
        {title}
      </Typography>
    </StyledServicesItem>
  );
};

export default ServicesItem;
