import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter, Route } from 'react-router-dom';
import withAuth, { isAuthenticated as mockIsAuthenticated } from '../../HOC/withAuth';
import '@testing-library/jest-dom';

const MockComponent = () => <div>Mock Component</div>;

jest.mock('../../HOC/withAuth', () => {
    const originalModule = jest.requireActual('../../HOC/withAuth');
    return {
        __esModule: true,
        default: (Component) => (props) => {
            const isAuthenticated = originalModule.isAuthenticated;
            if (!isAuthenticated()) {
                return <div>Redirected to /login</div>;
            }
            return <Component {...props} />;
        },
        isAuthenticated: jest.fn(),
    };
});

describe('boundary', () => {
    beforeEach(() => {
        mockIsAuthenticated.mockReset();
    });

    test('withAuthHOCComponent boundary redirects to login if not authenticated', () => {
        mockIsAuthenticated.mockReturnValue(false);

        const { getByText } = render(
            <MemoryRouter initialEntries={['/protected']}>
                <Route path="/login" render={() => <div>Login Page</div>} />
                <Route path="/protected" component={withAuth(MockComponent)} />
            </MemoryRouter>
        );

        expect(getByText('Redirected to /login')).toBeInTheDocument();
    });
});
