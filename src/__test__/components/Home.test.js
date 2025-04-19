import React from 'react';
import { render } from '@testing-library/react';
import Home from '../../components/Home';
import '@testing-library/jest-dom';

describe('boundary', () => {
  test('HomeComponent boundary renders Welcome to the Home Page heading', () => {
    const { getByText } = render(<Home />);
    expect(getByText('Welcome to the Home Page')).toBeInTheDocument();
  });

  test('HomeComponent boundary renders This page is accessible to everyone paragraph', () => {
    const { getByText } = render(<Home />);
    expect(getByText('This page is accessible to everyone.')).toBeInTheDocument();
  });
});
