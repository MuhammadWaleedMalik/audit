import { Job, DashboardUser } from '../admin/types';

export const mockJobs: Job[] = [
    {
        _id: 'mock-job-1',
        title: 'Senior Audit Manager',
        company: 'Financial Trust Group',
        location: 'Shanghai, China',
        description: 'Lead high-stakes internal audits for global financial operations.',
        salary: '¥45,000 - ¥65,000',
        status: 'open',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    },
    {
        _id: 'mock-job-2',
        title: 'Risk Compliance Analyst',
        company: 'Apex Solutions',
        location: 'Beijing, China',
        description: 'Analyze regulatory trends and ensure company-wide compliance.',
        salary: '¥25,000 - ¥35,000',
        status: 'open',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
    },
    {
        _id: 'mock-job-3',
        title: 'Internal Audit Associate',
        company: 'Global Logistics Corp',
        location: 'Shenzhen, China',
        description: 'Support the audit team in operational and financial reviews.',
        salary: '¥15,000 - ¥22,000',
        status: 'closed',
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days ago
    }
];

export const mockUsers: DashboardUser[] = [
    {
        _id: 'mock-user-1',
        name: 'John Doe',
        email: 'john.doe@example.com',
        role: 'user',
        createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        _id: 'mock-user-2',
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        role: 'admin',
        createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        _id: 'mock-user-3',
        name: 'Audit Professional',
        email: 'audit.pro@example.com',
        role: 'user',
        createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    }
];
