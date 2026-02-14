import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Box,
    Card,
    CardContent,
    TextField,
    Button,
    Typography,
    Alert,
    Container,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/hooks/useAuth';

const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(1, 'Password is required'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [loginError, setLoginError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormData) => {
        try {
            setIsSubmitting(true);
            setLoginError(null);
            await login(data.email, data.password);
            navigate('/');
        } catch (error) {
            setLoginError('Invalid email or password');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Container maxWidth="sm">
            <Box
                display="flex"
                flexDirection="column"
                justifyContent="center"
                minHeight="100vh"
                py={4}
            >
                <Card>
                    <CardContent sx={{ p: 4 }}>
                        <Typography variant="h4" component="h1" gutterBottom align="center">
                            Campaign Social Activity Tracker
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom align="center" mb={4}>
                            Sign in to access your dashboard
                        </Typography>

                        {loginError && (
                            <Alert severity="error" sx={{ mb: 3 }}>
                                {loginError}
                            </Alert>
                        )}

                        <form onSubmit={handleSubmit(onSubmit)}>
                            <TextField
                                {...register('email')}
                                label="Email"
                                type="email"
                                fullWidth
                                margin="normal"
                                error={!!errors.email}
                                helperText={errors.email?.message}
                                autoComplete="email"
                                autoFocus
                            />

                            <TextField
                                {...register('password')}
                                label="Password"
                                type="password"
                                fullWidth
                                margin="normal"
                                error={!!errors.password}
                                helperText={errors.password?.message}
                                autoComplete="current-password"
                            />

                            <Button
                                type="submit"
                                variant="contained"
                                fullWidth
                                size="large"
                                disabled={isSubmitting}
                                sx={{ mt: 3 }}
                            >
                                {isSubmitting ? 'Signing in...' : 'Sign In'}
                            </Button>
                        </form>

                        <Box mt={3}>
                            <Typography variant="caption" color="text.secondary" display="block">
                                Test credentials:
                            </Typography>
                            <Typography variant="caption" color="text.secondary" display="block">
                                Admin: admin@campaign.com / admin123
                            </Typography>
                            <Typography variant="caption" color="text.secondary" display="block">
                                Executive: executive@campaign.com / exec123
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>
            </Box>
        </Container>
    );
};
