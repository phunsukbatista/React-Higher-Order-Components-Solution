import React from 'react';
import { render } from '@testing-library/react';
import Dashboard from '../../components/Dashboard';
import '@testing-library/jest-dom';

describe('boundary', () => {
    test('DashboardComponent boundary renders Welcome to Your Dashboard heading', () => {
        const { getByText } = render(<Dashboard />);
        expect(getByText('Welcome to Your Dashboard')).toBeInTheDocument();
    });

    test('DashboardComponent boundary renders Only authenticated users can access this page paragraph', () => {
        const { getByText } = render(<Dashboard />);
        expect(getByText('Only authenticated users can access this page.')).toBeInTheDocument();
    });
});
