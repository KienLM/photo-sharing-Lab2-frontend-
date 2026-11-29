import { render, screen } from "@testing-library/react";
import App from "./App";

const originalFetch = window.fetch;

afterEach(() => {
  window.fetch = originalFetch;
});

test("renders users loaded from the API", async () => {
  window.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => [
      { _id: "user-1", first_name: "Test", last_name: "User", photoCount: 2, commentCount: 1 },
    ],
  });

  render(<App />);

  expect((await screen.findAllByText("Test User")).length).toBeGreaterThan(0);
  expect(screen.getByText("Lê Mạnh Kiên")).toBeInTheDocument();
});
