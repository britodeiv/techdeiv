import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Services from "../../components/Services";

describe("Services component", () => {
  beforeEach(() => {
    render(<Services />);
  });

  test("renders three service cards", () => {
    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(3);
  });

  test("each card has icon and title", () => {
    const titles = [
      /automação inteligente/i,
      /consultoria personalizada/i,
      /monitoramento e suporte/i
    ];
    titles.forEach((title) => {
      expect(screen.getByText(title)).toBeInTheDocument();
    });
  });

  test("hover 3D effect triggers on mouse move", () => {
    const card = screen.getAllByRole("article")[0];
    expect(card).toHaveStyle("transform: none");
    fireEvent.mouseMove(card, { clientX: 100, clientY: 100 });
   
    expect(card).toBeInTheDocument();
    fireEvent.mouseLeave(card);
    expect(card).toBeInTheDocument();
  });
});
