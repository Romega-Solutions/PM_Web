import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Legal from "./Legal";

describe("Legal pages", () => {
  it("renders the Terms of Service with the app's key rules", () => {
    render(<Legal type="terms" />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Terms of Service" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/December 26, 2026/)).toBeInTheDocument();
    expect(
      screen.getByText(/PinayMate is not a marriage or introduction agency/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/at least 18 years old/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /paid companionship, escort or sexual services, or marriage or partner arrangements for money/i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/free to use during beta testing/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /applicable laws of the Republic of the Philippines and applicable United States laws/i,
      ),
    ).toBeInTheDocument();
    expect(document.title).toBe("Terms of Service | PinayMate");
    expect(
      screen.getByRole("link", { name: /Read the Privacy Policy/ }),
    ).toHaveAttribute("href", "/privacy");
  });

  it("renders the Privacy Policy with retention, provider, and rights", () => {
    render(<Legal type="privacy" />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Privacy Policy" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/the report includes that conversation/),
    ).toBeInTheDocument();
    expect(screen.getByText(/^Supabase, which stores our database/)).toBeInTheDocument();
    expect(screen.getByText(/for up to 3 years/)).toBeInTheDocument();
    expect(
      screen.getByText(/Philippine Data Privacy Act of 2012/),
    ).toBeInTheDocument();
    expect(document.title).toBe("Privacy Policy | PinayMate");
  });

  it("links the footer to the direct legal URLs", () => {
    render(<Legal type="privacy" />);

    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByRole("link", { name: "Privacy" })).toHaveAttribute(
      "href",
      "/privacy",
    );
    expect(within(footer).getByRole("link", { name: "Terms" })).toHaveAttribute(
      "href",
      "/terms",
    );
  });
});
