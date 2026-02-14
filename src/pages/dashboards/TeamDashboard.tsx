import React, { useState } from 'react';
import {
    Box,
    Typography,
    Card,
    CardContent,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Chip,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
} from '@mui/material';
import WarningIcon from '@mui/icons-material/Warning';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ErrorAlert } from '@/components/common/ErrorAlert';
import { EmptyState } from '@/components/common/EmptyState';
import { useDashboardPolling } from '@/hooks/useDashboardPolling';
import { getTeamDashboard } from '@/api/dashboards';
import { formatRelativeTime } from '@/utils/auth';

export const TeamDashboardPage: React.FC = () => {
    const [teamId, setTeamId] = useState(1);

    const { data, loading, error, lastUpdated } = useDashboardPolling(
        () => getTeamDashboard(teamId),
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

    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h4" component="h1">
                    Team Dashboard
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
                        <InputLabel>Team</InputLabel>
                        <Select
                            value={teamId}
                            label="Team"
                            onChange={(e) => setTeamId(Number(e.target.value))}
                        >
                            <MenuItem value={1}>Team 1</MenuItem>
                            <MenuItem value={2}>Team 2</MenuItem>
                            <MenuItem value={3}>Team 3</MenuItem>
                        </Select>
                    </FormControl>
                </Box>
            </Box>

            <Typography variant="h6" gutterBottom>
                {data.team_name}
            </Typography>

            {/* Leaderboard */}
            <Typography variant="h6" gutterBottom mt={3}>
                Team Leaderboard
            </Typography>
            <Card sx={{ mb: 4 }}>
                <CardContent>
                    {data.leaderboard.length === 0 ? (
                        <EmptyState message="No leaderboard data available" />
                    ) : (
                        <TableContainer>
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell><strong>Rank</strong></TableCell>
                                        <TableCell><strong>Executive</strong></TableCell>
                                        <TableCell align="right"><strong>Total Posts</strong></TableCell>
                                        <TableCell align="right"><strong>Total Engagement</strong></TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {data.leaderboard.map((entry, index) => (
                                        <TableRow key={entry.executive_id}>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>{entry.executive_name}</TableCell>
                                            <TableCell align="right">
                                                {typeof entry.total_posts === "number"
                                                    ? entry.total_posts.toLocaleString()
                                                    : "—"}
                                            </TableCell>
                                            <TableCell align="right">
                                                {typeof entry.total_engagement === "number"
                                                    ? entry.total_engagement.toLocaleString()
                                                    : "—"}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    )}
                </CardContent>
            </Card>

            {/* Under Target Executives */}
            {data.under_target.length > 0 && (
                <>
                    <Typography variant="h6" gutterBottom display="flex" alignItems="center" gap={1}>
                        <WarningIcon color="warning" />
                        Executives Under Target
                    </Typography>
                    <Card>
                        <CardContent>
                            <TableContainer component={Paper} variant="outlined">
                                <Table>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell><strong>Executive</strong></TableCell>
                                            <TableCell><strong>KPI</strong></TableCell>
                                            <TableCell align="right"><strong>Current</strong></TableCell>
                                            <TableCell align="right"><strong>Target</strong></TableCell>
                                            <TableCell align="right"><strong>Gap</strong></TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {data.under_target.map((entry, index) => (
                                            <TableRow key={`${entry.executive_id}-${entry.kpi}-${index}`}>
                                                <TableCell>{entry.executive_name}</TableCell>
                                                <TableCell>{entry.kpi?.toUpperCase() ?? "—"}</TableCell>
                                                <TableCell align="right">
                                                    {typeof entry.current === "number"
                                                        ? entry.current.toLocaleString()
                                                        : "—"}
                                                </TableCell>
                                                <TableCell align="right">
                                                    {typeof entry.target === "number"
                                                        ? entry.target.toLocaleString()
                                                        : "—"}
                                                </TableCell>
                                                <TableCell align="right">
                                                    <Chip
                                                        label={`-${typeof entry.gap === "number" ? entry.gap.toLocaleString() : "—"}`}
                                                        color="error"
                                                        size="small"
                                                    />
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </CardContent>
                    </Card>
                </>
            )}
        </Box>
    );
};