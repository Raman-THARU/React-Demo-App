
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';

import DetailPage from '../Pages/DetailPage';
import { getUserById } from '../services/api';

// Mock the API
jest.mock('../services/api', () => ({
    getUserById: jest.fn(),
}));

// Sample user
const mockUser = {
    id: 1,
    name: 'Leanne Graham',
    username: 'Bret',
    email: 'leanne@example.com',
    phone: '1-770-736-8031',
    website: 'hildegard.org',
    address: {
        street: 'Kulas Light',
        suite: 'Apt. 556',
        city: 'Gwenborough',
        zipcode: '92998-3874',
    },
    company: {
        name: 'Romaguera-Crona',
        catchPhrase: 'Multi-layered client-server neural-net',
    },
};

// Helper function
function renderDetailPage() {
    return render(
        <MemoryRouter initialEntries={['/users/1']}>
            <Routes>
                <Route path="/users/:id" element={<DetailPage />} />
            </Routes>
        </MemoryRouter>
    );
}

beforeEach(() => {
    jest.resetAllMocks();
    getUserById.mockResolvedValue(mockUser);
});

describe('DetailPage Component', () => {

    it('displays user details after loading', async () => {
        renderDetailPage();

        expect(
            await screen.findByText('Leanne Graham')
        ).toBeInTheDocument();

        expect(screen.getByText('leanne@example.com')).toBeInTheDocument();
        expect(screen.getByText('Gwenborough')).toBeInTheDocument();
        expect(screen.getByText('Romaguera-Crona')).toBeInTheDocument();
    });

    it('displays loading message while fetching user', () => {
        getUserById.mockReturnValue(new Promise(() => {}));

        renderDetailPage();

        expect(
            screen.getByText(/loading user details/i)
        ).toBeInTheDocument();
    });

    it('displays an error when API request fails', async () => {
        getUserById.mockRejectedValueOnce(
            new Error('Failed to fetch user details')
        );

        renderDetailPage();

        expect(
            await screen.findByText('Failed to fetch user details')
        ).toBeInTheDocument();

        expect(
            screen.getByRole('button', { name: /back to users/i })
        ).toBeInTheDocument();
    });

    it('displays User not found when user does not exist', async () => {
        getUserById.mockResolvedValueOnce({});

        renderDetailPage();

        expect(
            await screen.findByText('User not found')
        ).toBeInTheDocument();
    });

    it('fetches the correct user based on route ID', async () => {
        renderDetailPage();

        await screen.findByText('Leanne Graham');

        expect(getUserById).toHaveBeenCalledWith('1');
    });

});
