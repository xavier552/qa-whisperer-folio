import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import AllProjects from "@/pages/AllProjects";

describe("All Projects category status labels", () => {
  it("reserves Coming Soon for Performance Testing, not Automation Testing World", () => {
    render(
      <MemoryRouter>
        <AllProjects />
      </MemoryRouter>,
    );

    const automationCard = screen.getByRole("link", {
      name: "View Automation Testing World projects",
    });
    const performanceCard = screen.getByRole("link", {
      name: "View Performance Testing projects",
    });

    expect(within(automationCard).queryByText("Coming Soon")).not.toBeInTheDocument();
    expect(within(performanceCard).getByText("Coming Soon")).toBeInTheDocument();
  });
});