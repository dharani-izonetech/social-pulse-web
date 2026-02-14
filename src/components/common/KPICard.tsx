import React from 'react';
import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

interface KPICardProps {
    title: string;
    value?: number;   // make optional to reflect reality
    target?: {
        value?: number;
        achieved: boolean;
    };
    subtitle?: string;
}

export const KPICard: React.FC<KPICardProps> = ({ title, value, target, subtitle }) => {
    const percentageOfTarget =
        target?.value && value ? (value / target.value) * 100 : null;

    return (
        <Card>
            <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={1}>
                    <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                        {title}
                    </Typography>
                    {target && (
                        target.achieved ? (
                            <CheckCircleIcon fontSize="small" color="success" />
                        ) : (
                            <CancelIcon fontSize="small" color="error" />
                        )
                    )}
                </Box>

                <Typography variant="h4" component="div" gutterBottom>
                    {typeof value === "number" ? value.toLocaleString() : "—"}
                </Typography>

                {target && (
                    <Box display="flex" alignItems="center" gap={1}>
                        <Typography variant="caption" color="text.secondary">
                            Target: {typeof target.value === "number" ? target.value.toLocaleString() : "—"}
                        </Typography>
                        {percentageOfTarget !== null && (
                            <Chip
                                size="small"
                                label={`${percentageOfTarget.toFixed(0)}%`}
                                color={target.achieved ? 'success' : 'error'}
                                icon={target.achieved ? <TrendingUpIcon /> : <TrendingDownIcon />}
                            />
                        )}
                    </Box>
                )}

                {subtitle && !target && (
                    <Typography variant="caption" color="text.secondary">
                        {subtitle}
                    </Typography>
                )}
            </CardContent>
        </Card>
    );
};