import * as React from 'react';

import MuiBox from '@mui/material/Box';
import MuiButton from '@mui/material/Button';
import MuiCard from '@mui/material/Card';
import MuiCardContent from '@mui/material/CardContent';
import MuiCheckbox from '@mui/material/Checkbox';
import MuiChip from '@mui/material/Chip';
import MuiDivider from '@mui/material/Divider';
import MuiLinearProgress from '@mui/material/LinearProgress';
import MuiLink from '@mui/material/Link';
import MuiList from '@mui/material/List';
import MuiListItem from '@mui/material/ListItem';
import MuiPaper from '@mui/material/Paper';
import MuiStack from '@mui/material/Stack';
import MuiTypography from '@mui/material/Typography';

type Task = {
    id: number;
    title: string;
    area: string;
    done: boolean;
};

type Room = {
    name: string;
    focus: string;
    color: string;
};

type Project = {
    name: string;
    nextStep: string;
    status: 'Planning' | 'In progress' | 'Done';
};

type Device = {
    name: string;
    location: string;
    status: 'Healthy' | 'Watch' | 'Needs help';
};

type TutorialLink = {
    label: string;
    url: string;
};

type DashboardData = {
    tasks: Task[];
    rooms: Room[];
    projects: Project[];
    devices: Device[];
    tutorials: TutorialLink[];
};

const storageKey = 'home-ops-dashboard-data';

const starterData: DashboardData = {
    tasks: [
        { id: 1, title: 'Water kitchen herbs', area: 'Kitchen', done: true },
        { id: 2, title: 'Check laundry filter', area: 'Laundry', done: false },
        { id: 3, title: 'Take recycling out', area: 'Garage', done: false },
        { id: 4, title: 'Review weekly meal plan', area: 'Family', done: true }
    ],
    rooms: [
        { name: 'Kitchen', focus: 'Meal prep, pantry, herbs', color: '#ffe8cc' },
        { name: 'Laundry', focus: 'Detergent, filters, linens', color: '#dbeafe' },
        { name: 'Garage', focus: 'Tools, bins, seasonal gear', color: '#dcfce7' },
        { name: 'Living Room', focus: 'Cozy resets and family time', color: '#fce7f3' }
    ],
    projects: [
        { name: 'Pantry refresh', nextStep: 'Label the snack bins', status: 'In progress' },
        { name: 'Guest room reset', nextStep: 'Pick a small lamp', status: 'Planning' },
        { name: 'Garden starter', nextStep: 'Move seedlings outside', status: 'Done' }
    ],
    devices: [
        { name: 'Wi-Fi router', location: 'Office shelf', status: 'Healthy' },
        { name: 'Washer', location: 'Laundry', status: 'Watch' },
        { name: 'Smoke detector', location: 'Hallway', status: 'Healthy' },
        { name: 'Thermostat', location: 'Living Room', status: 'Needs help' }
    ],
    tutorials: [
        { label: 'Home maintenance checklist ideas', url: 'https://www.familyhandyman.com/list/home-maintenance-checklist/' },
        { label: 'Beginner guide to localStorage', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage' },
        { label: 'Next.js pages router basics', url: 'https://nextjs.org/docs/pages/building-your-application/routing/pages-and-layouts' }
    ]
};

const getStatusColor = (status: Project['status'] | Device['status']) => {
    if (status === 'Done' || status === 'Healthy') {
        return 'success';
    }

    if (status === 'In progress' || status === 'Watch') {
        return 'warning';
    }

    return 'error';
};

const HomeOpsDashboard: React.FC = () => {
    const [dashboardData, setDashboardData] = React.useState<DashboardData>(starterData);
    const [hasLoadedSavedData, setHasLoadedSavedData] = React.useState(false);

    React.useEffect(() => {
        const savedDashboard = window.localStorage.getItem(storageKey);

        if (savedDashboard) {
            setDashboardData(JSON.parse(savedDashboard) as DashboardData);
        }

        setHasLoadedSavedData(true);
    }, []);

    React.useEffect(() => {
        if (hasLoadedSavedData) {
            window.localStorage.setItem(storageKey, JSON.stringify(dashboardData));
        }
    }, [dashboardData, hasLoadedSavedData]);

    const completedTasks = dashboardData.tasks.filter((task) => task.done).length;
    const progress = Math.round((completedTasks / dashboardData.tasks.length) * 100);

    const toggleTask = (taskId: number) => {
        setDashboardData((currentData) => ({
            ...currentData,
            tasks: currentData.tasks.map((task) => (task.id === taskId ? { ...task, done: !task.done } : task))
        }));
    };

    const resetDashboard = () => {
        setDashboardData(starterData);
    };

    return (
        <MuiBox
            component="main"
            sx={{
                minHeight: '100vh',
                py: { xs: 4, md: 6 },
                color: '#263238',
                background:
                    'radial-gradient(circle at top left, #fff7ed 0, transparent 34%), linear-gradient(135deg, #f8fafc 0%, #eef2ff 50%, #fdf2f8 100%)'
            }}
        >
            <MuiBox sx={{ maxWidth: 1160, mx: 'auto', px: { xs: 2, md: 3 } }}>
                <MuiPaper
                    elevation={0}
                    sx={{
                        p: { xs: 3, md: 5 },
                        mb: 3,
                        border: '1px solid #f1d5e7',
                        borderRadius: 6,
                        backgroundColor: 'rgba(255, 255, 255, 0.86)'
                    }}
                >
                    <MuiStack direction={{ xs: 'column', md: 'row' }} spacing={3} justifyContent="space-between">
                        <MuiBox>
                            <MuiChip label="Local household dashboard" sx={{ mb: 2, backgroundColor: '#fee2e2' }} />
                            <MuiTypography variant="h1" sx={{ fontSize: { xs: 36, md: 56 }, fontWeight: 800 }}>
                                Home Ops
                            </MuiTypography>
                            <MuiTypography variant="h5" sx={{ mt: 1, maxWidth: 620, color: '#586174' }}>
                                A simple place to track tasks, rooms, projects, devices, and useful notes.
                            </MuiTypography>
                        </MuiBox>

                        <MuiCard sx={{ minWidth: { md: 260 }, borderRadius: 5, backgroundColor: '#fff7ed' }}>
                            <MuiCardContent>
                                <MuiTypography variant="overline" sx={{ color: '#9a3412', fontWeight: 700 }}>
                                    Weekly progress
                                </MuiTypography>
                                <MuiTypography variant="h2" sx={{ my: 1, fontWeight: 800 }}>
                                    {progress}%
                                </MuiTypography>
                                <MuiLinearProgress
                                    variant="determinate"
                                    value={progress}
                                    sx={{ height: 12, borderRadius: 99, backgroundColor: '#fed7aa' }}
                                />
                                <MuiTypography variant="body2" sx={{ mt: 1.5, color: '#7c2d12' }}>
                                    {completedTasks} of {dashboardData.tasks.length} tasks are checked off.
                                </MuiTypography>
                            </MuiCardContent>
                        </MuiCard>
                    </MuiStack>
                </MuiPaper>

                <MuiBox
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', lg: '1.1fr 0.9fr' },
                        gap: 3
                    }}
                >
                    <MuiCard sx={{ borderRadius: 5 }}>
                        <MuiCardContent>
                            <MuiStack direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
                                <MuiBox>
                                    <MuiTypography variant="h4" sx={{ fontWeight: 800 }}>
                                        Task list
                                    </MuiTypography>
                                    <MuiTypography sx={{ color: '#64748b' }}>
                                        Checkboxes save automatically in this browser.
                                    </MuiTypography>
                                </MuiBox>
                                <MuiButton variant="outlined" size="small" onClick={resetDashboard}>
                                    Reset sample data
                                </MuiButton>
                            </MuiStack>

                            <MuiList sx={{ mt: 2 }}>
                                {dashboardData.tasks.map((task) => (
                                    <MuiListItem
                                        key={task.id}
                                        disableGutters
                                        sx={{
                                            px: 1,
                                            py: 1.5,
                                            borderBottom: '1px solid #eef2f7'
                                        }}
                                    >
                                        <MuiCheckbox checked={task.done} onChange={() => toggleTask(task.id)} />
                                        <MuiBox>
                                            <MuiTypography
                                                sx={{
                                                    fontWeight: 700,
                                                    textDecoration: task.done ? 'line-through' : 'none',
                                                    color: task.done ? '#94a3b8' : '#263238'
                                                }}
                                            >
                                                {task.title}
                                            </MuiTypography>
                                            <MuiTypography variant="body2" sx={{ color: '#64748b' }}>
                                                {task.area}
                                            </MuiTypography>
                                        </MuiBox>
                                    </MuiListItem>
                                ))}
                            </MuiList>
                        </MuiCardContent>
                    </MuiCard>

                    <MuiCard sx={{ borderRadius: 5 }}>
                        <MuiCardContent>
                            <MuiTypography variant="h4" sx={{ mb: 2, fontWeight: 800 }}>
                                Rooms and zones
                            </MuiTypography>
                            <MuiBox sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                                {dashboardData.rooms.map((room) => (
                                    <MuiPaper
                                        key={room.name}
                                        elevation={0}
                                        sx={{ p: 2, borderRadius: 4, backgroundColor: room.color }}
                                    >
                                        <MuiTypography variant="h6" sx={{ fontWeight: 800 }}>
                                            {room.name}
                                        </MuiTypography>
                                        <MuiTypography variant="body2" sx={{ color: '#475569' }}>
                                            {room.focus}
                                        </MuiTypography>
                                    </MuiPaper>
                                ))}
                            </MuiBox>
                        </MuiCardContent>
                    </MuiCard>

                    <MuiCard sx={{ borderRadius: 5 }}>
                        <MuiCardContent>
                            <MuiTypography variant="h4" sx={{ mb: 2, fontWeight: 800 }}>
                                Projects
                            </MuiTypography>
                            <MuiStack spacing={2}>
                                {dashboardData.projects.map((project) => (
                                    <MuiPaper key={project.name} elevation={0} sx={{ p: 2, borderRadius: 4, border: '1px solid #e2e8f0' }}>
                                        <MuiStack direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
                                            <MuiTypography sx={{ fontWeight: 800 }}>{project.name}</MuiTypography>
                                            <MuiChip label={project.status} color={getStatusColor(project.status)} size="small" />
                                        </MuiStack>
                                        <MuiTypography variant="body2" sx={{ mt: 1, color: '#64748b' }}>
                                            Next step: {project.nextStep}
                                        </MuiTypography>
                                    </MuiPaper>
                                ))}
                            </MuiStack>
                        </MuiCardContent>
                    </MuiCard>

                    <MuiCard sx={{ borderRadius: 5 }}>
                        <MuiCardContent>
                            <MuiTypography variant="h4" sx={{ mb: 2, fontWeight: 800 }}>
                                Device health
                            </MuiTypography>
                            <MuiStack spacing={1.5}>
                                {dashboardData.devices.map((device) => (
                                    <MuiStack
                                        key={device.name}
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                        spacing={2}
                                        sx={{ p: 1.5, borderRadius: 3, backgroundColor: '#f8fafc' }}
                                    >
                                        <MuiBox>
                                            <MuiTypography sx={{ fontWeight: 800 }}>{device.name}</MuiTypography>
                                            <MuiTypography variant="body2" sx={{ color: '#64748b' }}>
                                                {device.location}
                                            </MuiTypography>
                                        </MuiBox>
                                        <MuiChip label={device.status} color={getStatusColor(device.status)} size="small" />
                                    </MuiStack>
                                ))}
                            </MuiStack>
                        </MuiCardContent>
                    </MuiCard>
                </MuiBox>

                <MuiCard sx={{ mt: 3, borderRadius: 5 }}>
                    <MuiCardContent>
                        <MuiTypography variant="h4" sx={{ fontWeight: 800 }}>
                            Notes and tutorial links
                        </MuiTypography>
                        <MuiTypography sx={{ mt: 1, color: '#64748b' }}>
                            Keep helpful links here while you grow the dashboard.
                        </MuiTypography>
                        <MuiDivider sx={{ my: 2 }} />
                        <MuiStack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                            {dashboardData.tutorials.map((tutorial) => (
                                <MuiLink
                                    key={tutorial.url}
                                    href={tutorial.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    underline="none"
                                    sx={{
                                        flex: 1,
                                        p: 2,
                                        borderRadius: 4,
                                        color: '#3730a3',
                                        backgroundColor: '#eef2ff',
                                        fontWeight: 800
                                    }}
                                >
                                    {tutorial.label}
                                </MuiLink>
                            ))}
                        </MuiStack>
                    </MuiCardContent>
                </MuiCard>
            </MuiBox>
        </MuiBox>
    );
};

export default HomeOpsDashboard;
