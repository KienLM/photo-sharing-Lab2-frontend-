import { render, screen } from "@testing-library/react";
import App from "./App";

const originalFetch = global.fetch;

afterEach(() => {
  global.fetch = originalFetch;
});

test("renders users loaded from the API", async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => [
      { _id: "user-1", first_name: "Ian", last_name: "Malcolm", photoCount: 2, commentCount: 1 },
    ],
  });

  render(<App />);

  expect((await screen.findAllByText("Ian Malcolm")).length).toBeGreaterThan(0);
  expect(screen.getByText("Lê Mạnh Kiên")).toBeInTheDocument();
  expect(global.fetch).toHaveBeenCalledWith(expect.stringMatching(/\/user\/summary$/));
});
