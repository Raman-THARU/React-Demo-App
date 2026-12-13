
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';

import MainPage from '../Pages/Mainpage';
import { AuthProvider } from '../context/AuthContext';
import { getUsers } from '../services/api';

// Mock the API
jest.mock('../services/api', () => ({
    getUsers: jest.fn(),
}));

// Sample users for testing
const mockUsers = [
    {
        id: 1,
        name: 'Leanne Graham',
        username: 'Bret',
        email: 'leanne@example.com'
    },
    {
        id: 2,
        name: 'Ervin Howell',
        username: 'Antonette',
        email: 'ervin@example.com'
    },
];

// Helper function
function renderMainPage() {
    return render(
        <MemoryRouter>
            <AuthProvider>
                <MainPage />
            </AuthProvider>
        </MemoryRouter>
    );
}

beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
    getUsers.mockResolvedValue(mockUsers);
});

describe('MainPage Component', () => {

    it('displays users after loading', async () => {
        renderMainPage();

        expect(
            await screen.findByText('Leanne Graham')
        ).toBeInTheDocument();

        expect(screen.getByText('Ervin Howell')).toBeInTheDocument();
    });

    it('displays the loading message while fetching users', () => {
        getUsers.mockReturnValue(new Promise(() => {}));

        renderMainPage();

        expect(
            screen.getByText(/loading users/i)
        ).toBeInTheDocument();
    });

    it('filters users when searching', async () => {
        renderMainPage();

        await screen.findByText('Leanne Graham');

        const searchInput = screen.getByPlaceholderText(
            /search by name, username or email/i
        );

        fireEvent.change(searchInput, {
            target: { value: 'Ervin' },
        });

        expect(screen.getByText('Ervin Howell')).toBeInTheDocument();

        expect(
            screen.queryByText('Leanne Graham')
        ).not.toBeInTheDocument();
    });

    it('shows an error when the API request fails', async () => {
        getUsers.mockRejectedValueOnce(
            new Error('Failed to fetch users')
        );

        renderMainPage();

        expect(
            await screen.findByText('Failed to fetch users')
        ).toBeInTheDocument();
    });

    it('retrieves users when Try Again is clicked', async () => {
        getUsers
            .mockRejectedValueOnce(new Error('Failed to fetch users'))
            .mockResolvedValueOnce(mockUsers);

        renderMainPage();

        await screen.findByText('Failed to fetch users');

        fireEvent.click(
            screen.getByRole('button', { name: /try again/i })
        );

        expect(
            await screen.findByText('Leanne Graham')
        ).toBeInTheDocument();

        expect(getUsers).toHaveBeenCalledTimes(2);
    });

    it('provides the correct link to user details', async () => {
        renderMainPage();

        await screen.findByText('Leanne Graham');

        const detailsLinks = screen.getAllByRole('link', {
            name: /view details/i,
        });

        expect(detailsLinks[0]).toHaveAttribute('href', '/users/1');
        expect(detailsLinks[1]).toHaveAttribute('href', '/users/2');
    });

});
