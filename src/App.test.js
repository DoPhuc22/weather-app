import { render, screen } from "@testing-library/react";
import App from "./App";

test("hiển thị tiêu đề trang", () => {
  render(<App />);
  const heading = screen.getByRole("heading", { name: /tra cứu thời tiết/i });
  expect(heading).toBeInTheDocument();
});
