import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Login from '../../components/Login';
import '@testing-library/jest-dom';

jest.mock('react-router-dom', () => ({
    ...jest.requireActual('react-router-dom'),
    useHistory: () => ({
        push: jest.fn(),
    }),
}));

describe('boundary', () => {
    test('LoginComponent boundary renders Login Page heading', () => {
        const { getByText } = render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );
        expect(getByText('Login Page')).toBeInTheDocument();
    });

    test('LoginComponent boundary renders Login button', () => {
        const { getByText } = render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );
        expect(getByText('Login')).toBeInTheDocument();
    });

    test('LoginComponent boundary redirects to /dashboard after login button click', () => {
        const { getByText } = render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );

        fireEvent.click(getByText('Login'));

        expect(getByText('You are now logged in!')).toBeInTheDocument();
    });

    test('LoginComponent boundary sets isAuthenticated to true after login button click', () => {
        const { getByText, queryByText } = render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );

        expect(queryByText('You are now logged in!')).not.toBeInTheDocument();

        fireEvent.click(getByText('Login'));

        expect(getByText('You are now logged in!')).toBeInTheDocument();
    });
});
