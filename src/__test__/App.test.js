import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter, Route } from 'react-router-dom';
import App from '../App';
import '@testing-library/jest-dom';

// Mock the withAuth HOC for testing
jest.mock('../HOC/withAuth', () => (Component) => (props) => <Component {...props} />);

describe('boundary', () => {
  test('AppComponent boundary renders Authentication App heading', () => {
    const { getByText } = render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
    expect(getByText('Authentication App')).toBeInTheDocument();
  });

  test('AppComponent boundary renders Home component when path is "/"', () => {
    const { getByText } = render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );
    expect(getByText('Welcome to the Home Page')).toBeInTheDocument();
    expect(getByText('This page is accessible to everyone.')).toBeInTheDocument();
  });
});
