import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import BlogView from "../components/BlogView";

const blogData = {
    id: "b1",
    title: "most leave are green",
    author: "Aino",
    url: "www.aino.com",
    likes: 5,
    user: {
        username: "fan",
        name: "fan",
        id: "123456",
    },
};

const creator = { id: "123456", username: "fan", name: "fan" };
const otherUser = { id: "999999", username: "root", name: "root" };

// BlogView 用 useParams 读 id，所以要放进真的路由里，并把地址设成 /blogs/b1
const renderView = (userData, handleLike = vi.fn(), handleDelete = vi.fn()) => {
    render(
        <MemoryRouter initialEntries={["/blogs/b1"]}>
            <Routes>
                <Route
                    path="/blogs/:id"
                    element={
                        <BlogView
                            blogs={[blogData]}
                            userData={userData}
                            handleLike={handleLike}
                            handleDelete={handleDelete}
                        />
                    }
                />
            </Routes>
        </MemoryRouter>,
    );
};

test("unauthenticated user sees blog info and likes, but no buttons", () => {
    renderView(null);

    expect(screen.getByText("most leave are green Aino")).toBeVisible();
    expect(screen.getByText("www.aino.com")).toBeVisible();
    expect(screen.getByText("likes 5")).toBeVisible();

    expect(screen.queryAllByRole("button")).toHaveLength(0);
});

test("logged-in user who is not the creator sees only the like button", () => {
    renderView(otherUser);

    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(1);
    expect(screen.getByRole("button", { name: "like" })).toBeVisible();
    expect(screen.queryByRole("button", { name: "remove" })).toBeNull();
});

test("creator sees both like and remove buttons", () => {
    renderView(creator);

    expect(screen.getByRole("button", { name: "like" })).toBeVisible();
    expect(screen.getByRole("button", { name: "remove" })).toBeVisible();
});

test("clicking like calls handleLike with likes + 1", async () => {
    const mockLike = vi.fn();
    renderView(otherUser, mockLike);

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "like" }));

    expect(mockLike).toHaveBeenCalledTimes(1);
    expect(mockLike.mock.calls[0][0].likes).toBe(6);
});