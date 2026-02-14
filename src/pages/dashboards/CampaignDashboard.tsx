import React from 'react';
import {
    Box,
    Typography,
    Grid,
    Card,
    CardContent,
    Chip,
} from '@mui/material';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ErrorAlert } from '@/components/common/ErrorAlert';
import { useDashboardPolling } from '@/hooks/useDashboardPolling';
import { getCampaignDashboard } from '@/api/dashboards';
import { formatRelativeTime } from '@/utils/auth';

const COLORS = ['#4caf50', '#f44336'];

export const CampaignDashboardPage: React.FC = () => {
    const { data, loading, error, lastUpdated } = useDashboardPolling(
        getCampaignDashboard,
        { pollingInterval: 60000 }
    );

    if (loading && !data) {
        return <LoadingSpinner />;
    }

    if (error) {
        return <ErrorAlert message={error.detail} />;
    }

    if (!data) {
        return <ErrorAlert message="No data available" />;
    }

    const performanceData = [
        { name: 'On Target', value: data.executives_on_target ?? 0 },
        { name: 'Under Target', value: data.executives_under_target ?? 0 },
    ];

    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h4" component="h1">
                    Campaign Dashboard
                </Typography>
                {lastUpdated && (
                    <Chip
                        label={`Last updated: ${formatRelativeTime(lastUpdated.toISOString())}`}
                        size="small"
                        variant="outlined"
                    />
                )}
            </Box>

            <Typography variant="h6" gutterBottom>
                {data.tenant_name}
            </Typography>

            {/* Overview Cards */}
            <Grid container spacing={3} mb={4} mt={2}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                                Total Executives
                            </Typography>
                            <Typography variant="h4">
                                {typeof data.total_executives === "number" ? data.total_executives : "—"}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                                Total Posts (7d)
                            </Typography>
                            <Typography variant="h4">
                                {typeof data.total_posts_7d === "number"
                                    ? data.total_posts_7d.toLocaleString()
                                    : "—"}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                                Total Engagement (7d)
                            </Typography>
                            <Typography variant="h4">
                                {typeof data.total_engagement_7d === "number"
                                    ? data.total_engagement_7d.toLocaleString()
                                    : "—"}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                                Avg Posts per Executive
                            </Typography>
                            <Typography variant="h4">
                                {typeof data.avg_posts_per_executive_7d === "number"
                                    ? data.avg_posts_per_executive_7d.toFixed(1)
                                    : "—"}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Performance Chart */}
            <Typography variant="h6" gutterBottom>
                Executive Performance
            </Typography>
            <Card>
                <CardContent>
                    <Grid container spacing={3}>
                        <Grid item xs={12} md={6}>
                            <ResponsiveContainer width="100%" height={300}>
                                <PieChart>
                                    <Pie
                                        data={performanceData}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={({ name, value }) => `${name}: ${value}`}
                                        outerRadius={100}
                                        fill="#8884d8"
                                        dataKey="value"
                                    >
                                        {performanceData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <Box display="flex" flexDirection="column" justifyContent="center" height="100%" gap={2}>
                                <Card variant="outlined">
                                    <CardContent>
                                        <Typography variant="subtitle2" color="text.secondary">
                                            Executives on Target
                                        </Typography>
                                        <Box display="flex" alignItems="center" gap={2} mt={1}>
                                            <Typography variant="h3" color="success.main">
                                                {typeof data.executives_on_target === "number"
                                                    ? data.executives_on_target
                                                    : "—"}
                                            </Typography>
                                            {typeof data.executives_on_target === "number" &&
                                             typeof data.total_executives === "number" &&
                                             data.total_executives > 0 && (
                                                <Chip
                                                    label={`${((data.executives_on_target / data.total_executives) * 100).toFixed(0)}%`}
                                                    color="success"
                                                    size="small"
                                                />
                                            )}
                                        </Box>
                                    </CardContent>
                                </Card>

                                <Card variant="outlined">
                                    <CardContent>
                                        <Typography variant="subtitle2" color="text.secondary">
                                            Executives Under Target
                                        </Typography>
                                        <Box display="flex" alignItems="center" gap={2} mt={1}>
                                            <Typography variant="h3" color="error.main">
                                                {typeof data.executives_under_target === "number"
                                                    ? data.executives_under_target
                                                    : "—"}
                                            </Typography>
                                            {typeof data.executives_under_target === "number" &&
                                             typeof data.total_executives === "number" &&
                                             data.total_executives > 0 && (
                                                <Chip
                                                    label={`${((data.executives_under_target / data.total_executives) * 100).toFixed(0)}%`}
                                                    color="error"
                                                    size="small"
                                                />
                                            )}
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Box>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </Box>
    );
};