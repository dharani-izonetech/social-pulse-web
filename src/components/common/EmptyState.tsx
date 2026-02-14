import React from 'react';
import { Box, Typography } from '@mui/material';
import InboxIcon from '@mui/icons-material/Inbox';

interface EmptyStateProps {
    message?: string;
    icon?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
    message = 'No data available',
    icon
}) => {
    return (
        <Box
            display="flex"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
            minHeight="300px"
            gap={2}
        >
            {icon || <InboxIcon sx={{ fontSize: 64, color: 'text.disabled' }} />}
            <Typography variant="body1" color="text.secondary">
                {message}
            </Typography>
        </Box>
    );
};
