// components/TutorApplication.test.tsx

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TutorApplication from './TutorApplicationForm'; // Ensure correct path and import
import '@testing-library/jest-dom';
import { useRouter } from 'next/router';

// Mock useRouter from Next.js
jest.mock('next/router', () => ({
  useRouter: jest.fn(),
}));

beforeEach(() => {
  //  Clear mocks and localStorage before each test
  (useRouter as jest.Mock).mockReturnValue({
    push: jest.fn(),
  });
  localStorage.clear();
  jest.clearAllMocks();
});

test('renders all required form inputs', () => {
  render(<TutorApplication />);

  expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Select Role/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Select Course/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Previous Roles/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Availability/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Skills/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Academic Credentials/i)).toBeInTheDocument();
});

test('shows alert for invalid course code on submit', () => {
  window.alert = jest.fn();
  render(<TutorApplication />);

  fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'John Doe' } });
  fireEvent.change(screen.getByLabelText(/Select Role/i), { target: { value: 'Tutor' } });
  fireEvent.change(screen.getByLabelText(/Select Course/i), { target: { value: 'INVALID' } });
  fireEvent.change(screen.getByLabelText(/Availability/i), { target: { value: 'Full-time' } });
  fireEvent.change(screen.getByLabelText(/Skills/i), { target: { value: 'JS' } });
  fireEvent.change(screen.getByLabelText(/Academic Credentials/i), { target: { value: 'Masters' } });

  fireEvent.click(screen.getByRole('button', { name: /Submit Application/i }));

  expect(window.alert).toHaveBeenCalledWith('Course code must match COSCxxxx format.');
});

test('shows alert for invalid availability', () => {
  window.alert = jest.fn();
  render(<TutorApplication />);

  fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Jane Doe' } });
  fireEvent.change(screen.getByLabelText(/Select Role/i), { target: { value: 'Tutor' } });
  fireEvent.change(screen.getByLabelText(/Select Course/i), { target: { value: 'COSC1234' } });
  fireEvent.change(screen.getByLabelText(/Availability/i), { target: { value: 'Invalid' } });
  fireEvent.change(screen.getByLabelText(/Skills/i), { target: { value: 'React' } });
  fireEvent.change(screen.getByLabelText(/Academic Credentials/i), { target: { value: 'PhD' } });

  fireEvent.click(screen.getByRole('button', { name: /Submit Application/i }));

  expect(window.alert).toHaveBeenCalledWith('Availability must be either Full-time or Part-time.');
});

test('submits form and saves to localStorage', () => {
  const mockPush = jest.fn();
  (useRouter as jest.Mock).mockReturnValue({ push: mockPush });
  window.alert = jest.fn();

  render(<TutorApplication />);

  fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Alice Smith' } });
  fireEvent.change(screen.getByLabelText(/Select Role/i), { target: { value: 'Lab Assistant' } });
  fireEvent.change(screen.getByLabelText(/Select Course/i), { target: { value: 'COSC2345' } });
  fireEvent.change(screen.getByLabelText(/Availability/i), { target: { value: 'Part-time' } });
  fireEvent.change(screen.getByLabelText(/Skills/i), { target: { value: 'Data Analysis' } });
  fireEvent.change(screen.getByLabelText(/Academic Credentials/i), { target: { value: 'Bachelor' } });

  fireEvent.click(screen.getByRole('button', { name: /Submit Application/i }));

  expect(window.alert).toHaveBeenCalledWith('Application submitted successfully!');
  expect(mockPush).toHaveBeenCalledWith('/tutor-page');

  const stored = JSON.parse(localStorage.getItem('tutorApplicationList') || '[]');
  expect(stored).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        name: 'Alice Smith',
        role: 'Lab Assistant',
      }),
    ])
  );
});

test('form updates on input change', () => {
  render(<TutorApplication />);

  const nameInput = screen.getByLabelText(/Full Name/i);
  fireEvent.change(nameInput, { target: { value: 'Changed Name' } });

  expect((nameInput as HTMLInputElement).value).toBe('Changed Name');
});

