import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { afterEach, beforeEach, describe, expect, it } from '@jest/globals';
import Login from '../Pages/Login';

// Helper function
function renderLogin() {
    return render(
        <MemoryRouter>
            <AuthProvider>
                <Login />
            </AuthProvider>
        </MemoryRouter>
    );
}

// Clear localStorage before each test
beforeEach(() => {
    localStorage.clear();
});

// Cleanup after each test
afterEach(() => {
    cleanup();
});

describe('Login Component', () => {

    // Test 1: Empty phone number
    it('shows an error when phone number is empty', () => {
        renderLogin();

        fireEvent.click(
            screen.getByRole('button', { name: /login/i })
        );

        expect(
            screen.getByText('Phone number is required')
        ).toBeInTheDocument();
    });

    // Test 2: Invalid phone number
    it('shows an error for an invalid phone number', () => {
        renderLogin();

        const phoneInput = screen.getByPlaceholderText(
            '+254712345678'
        );

        fireEvent.change(phoneInput, {
            target: { value: '123456789' }
        });

        fireEvent.click(
            screen.getByRole('button', { name: /login/i })
        );

        expect(
            screen.getByText(
                'Please enter valid phone number starting with +254'
            )
        ).toBeInTheDocument();
    });

    // Test 3: Successful login
    it('logs in successfully with the correct phone number', () => {
        renderLogin();

        const phoneInput = screen.getByPlaceholderText(
            '+254712345678'
        );

        fireEvent.change(phoneInput, {
            target: { value: '+254712345678' }
        });

        fireEvent.click(
            screen.getByRole('button', { name: /login/i })
        );

        expect(
            localStorage.getItem('authPhone')
        ).toBe('+254712345678');
    });
});
