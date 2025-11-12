import React from 'react';
import { render } from '@testing-library/react-native';
import App from '../App';

// Mock the services
jest.mock('../src/services/AudioService', () => ({
  default: {
    initialize: jest.fn().mockResolvedValue(undefined),
    cleanup: jest.fn(),
  },
}));

jest.mock('../src/services/NotificationService', () => ({
  default: {
    initialize: jest.fn().mockResolvedValue(undefined),
  },
}));

describe('App', () => {
  it('renders without crashing', () => {
    const { getByText } = render(<App />);
    // This is a basic smoke test
    expect(getByText).toBeDefined();
  });
});
