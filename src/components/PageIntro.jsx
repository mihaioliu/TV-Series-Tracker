import { Box, Typography } from '@mui/material';

export default function PageIntro({ eyebrow, title, description, children }) {
  return (
    <Box className="page-intro">
      {eyebrow && <Typography className="eyebrow">{eyebrow}</Typography>}
      <div className="intro-row">
        <div>
          <Typography variant="h1" component="h1" className="page-title">{title}</Typography>
          {description && <Typography color="text.secondary" className="page-description">{description}</Typography>}
        </div>
        {children}
      </div>
    </Box>
  );
}
