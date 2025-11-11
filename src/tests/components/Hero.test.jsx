import React from "react";
import { render, screen } from "@testing-library/react";
import Hero from "../../components/Hero";

describe("Hero component", () => {
  beforeEach(() => {
    render(<Hero />);
  });

  test("renders headline", () => {
    expect(
      screen.getByRole("heading", {
        name: /automação e ia para transformar seu negócio/i
      })
    ).toBeInTheDocument();
  });

  test("renders subheadline", () => {
    expect(
      screen.getByText(/impulsione eficiência, inovação e crescimento/i)
    ).toBeInTheDocument();
  });

  test('renders pulsating button with label "Solicitar Automação"', () => {
    const button = screen.getByRole("button", { name: /solicitar automação/i });
    expect(button).toBeInTheDocument();
  });
});
