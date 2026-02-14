import React from 'react';
import { CircularProgress, Box, Typography } from '@mui/material';

export const LoadingSpinner: React.FC = () => {
    return (
        <Box
            display="flex"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
            minHeight="400px"
            gap={2}
        >
            <CircularProgress size={48} />
            <Typography variant="body2" color="text.secondary">
                Loading...
            </Typography>
        </Box>
    );
};
