import { render, screen, fireEvent } from "@testing-library/react";
import FilterBar from "@/components/FilterBar";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useQueryState } from "nuqs";

describe("FilterBar", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should render the search input correctly", () => {
    render(<FilterBar />);
    expect(
      screen.getByPlaceholderText(/search activities/i),
    ).toBeInTheDocument();
  });

  it("should update URL/State when a category is clicked", () => {
    render(<FilterBar />);

    // In FilterBar.tsx:
    // const [search, setSearch] = useQueryState('q', ...)
    // const [category, setCategory] = useQueryState('category', ...)

    const securityButton = screen.getByText(/security/i);
    fireEvent.click(securityButton);

    // Get the setter returned by the second call to useQueryState
    const mockUseQueryState = vi.mocked(useQueryState);

    // Check the calls
    expect(mockUseQueryState).toHaveBeenCalledWith(
      "category",
      expect.anything(),
    );

    // Verify the setter was called. The setter is the 2nd element of the returned array.
    const setter = mockUseQueryState.mock.results[1].value[1];
    expect(setter).toHaveBeenCalledWith("security");
  });

  it("should allow typing in search input", () => {
    render(<FilterBar />);
    const input = screen.getByPlaceholderText(
      /search activities/i,
    ) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "test search" } });

    expect(input.value).toBe("test search");
  });
});
