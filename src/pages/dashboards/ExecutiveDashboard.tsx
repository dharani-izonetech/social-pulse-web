import React, { useState } from 'react';
import {
    Box,
    Typography,
    Grid,
    Card,
    CardContent,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Chip,
} from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { KPICard } from '@/components/common/KPICard';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ErrorAlert } from '@/components/common/ErrorAlert';
import { useDashboardPolling } from '@/hooks/useDashboardPolling';
import { getExecutiveDashboard } from '@/api/dashboards';
import { formatRelativeTime } from '@/utils/auth';

export const ExecutiveDashboardPage: React.FC = () => {
    const [executiveId, setExecutiveId] = useState(1);

    const { data, loading, error, lastUpdated } = useDashboardPolling(
        () => getExecutiveDashboard(executiveId),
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

    // Prepare chart data for last 7 days
    const chartData = [
        { name: 'Posts', value: data.last_7_days.posts },
        { name: 'Shares', value: data.last_7_days.shares },
        { name: 'Retweets', value: data.last_7_days.retweets },
        { name: 'Replies', value: data.last_7_days.replies },
        { name: 'Comments', value: data.last_7_days.comments },
        { name: 'Likes', value: data.last_7_days.likes },
        { name: 'Follows', value: data.last_7_days.follows },
    ];

    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h4" component="h1">
                    Executive Dashboard
                </Typography>
                <Box display="flex" alignItems="center" gap={2}>
                    {lastUpdated && (
                        <Chip
                            label={`Last updated: ${formatRelativeTime(lastUpdated.toISOString())}`}
                            size="small"
                            variant="outlined"
                        />
                    )}
                    <FormControl size="small" sx={{ minWidth: 200 }}>
                        <InputLabel>Executive</InputLabel>
                        <Select
                            value={executiveId}
                            label="Executive"
                            onChange={(e) => setExecutiveId(Number(e.target.value))}
                        >
                            <MenuItem value={1}>Executive 1</MenuItem>
                            <MenuItem value={2}>Executive 2</MenuItem>
                            <MenuItem value={3}>Executive 3</MenuItem>
                        </Select>
                    </FormControl>
                </Box>
            </Box>

            <Typography variant="h6" gutterBottom>
                {data.executive_name}
            </Typography>

            {/* Today's KPIs */}
            <Typography variant="h6" gutterBottom mt={3}>
                Today's Activity
            </Typography>
            <Grid container spacing={3} mb={4}>
                <Grid item xs={12} sm={6} md={3}>
                    <KPICard title="Posts" value={data.today.posts} target={data.targets.posts} />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <KPICard title="Shares" value={data.today.shares} target={data.targets.shares} />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <KPICard title="Retweets" value={data.today.retweets} target={data.targets.retweets} />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <KPICard title="Likes" value={data.today.likes} target={data.targets.likes} />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <KPICard title="Replies" value={data.today.replies} target={data.targets.replies} />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <KPICard title="Comments" value={data.today.comments} target={data.targets.comments} />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <KPICard title="Follows" value={data.today.follows} target={data.targets.follows} />
                </Grid>
            </Grid>

            {/* Last 7 Days Chart */}
            <Typography variant="h6" gutterBottom>
                Last 7 Days Performance
            </Typography>
            <Card>
                <CardContent>
                    <ResponsiveContainer width="100%" height={400}>
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="value" fill="#1976d2" name="Count" />
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            <Box mt={2}>
                <Typography variant="caption" color="text.secondary">
                    Last synced: {formatRelativeTime(data.last_sync_at)}
                </Typography>
            </Box>
        </Box>
    );
};
