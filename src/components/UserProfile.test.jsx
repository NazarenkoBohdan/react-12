import { render, screen, waitFor } from "@testing-library/react";
import UserProfile from "./UserProfile";
import { vi } from "vitest";


global.fetch = vi.fn();

const mockUser = {
    name: "Leanne Graham",
    email: "Sincere@april.biz",
    username: "Bret",
    phone: "1-770-736-8031 x56442",
    website: "hildegard.org",
};

describe("UserProfile", () => {
    beforeEach(() => {
        fetch.mockClear();
    });

    it("показує індикатор завантаження під час запиту", async () => {
        fetch.mockImplementation(() =>
            new Promise(() => {}) // Затримка
        );

        render(<UserProfile />);
        expect(screen.getByText(/Завантаження користувача/i)).toBeInTheDocument();
    });

    it("відображає дані користувача після успішного запиту", async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => mockUser,
        });

        render(<UserProfile />);

        await waitFor(() => {
            expect(screen.getByText(mockUser.name)).toBeInTheDocument();
            expect(screen.getByText(`Email: ${mockUser.email}`)).toBeInTheDocument();
        });
    });

    it("показує повідомлення про помилку у разі невдалого запиту", async () => {
        fetch.mockResolvedValueOnce({
            ok: false,
        });

        render(<UserProfile />);

        await waitFor(() => {
            expect(screen.getByText(/Помилка/i)).toBeInTheDocument();
        });
    });
});
