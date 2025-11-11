import React from "react";
import { render, screen } from "@testing-library/react";
import App from "../App";

describe("App component", () => {
  beforeEach(() => {
    render(<App />);
  });

  test("renders Hero section", () => {
    expect(screen.getByLabelText(/seção hero/i)).toBeInTheDocument();
  });

  test("renders Services section", () => {
    expect(screen.getByLabelText(/seção de serviços/i)).toBeInTheDocument();
  });

  test("renders Automation Process section", () => {
    expect(screen.getByLabelText(/processo de automação/i)).toBeInTheDocument();
  });

  test("renders Results section", () => {
    expect(screen.getByLabelText(/resultados/i)).toBeInTheDocument();
  });

  test("renders Testimonials section", () => {
    expect(screen.getByLabelText(/depoimentos de clientes/i)).toBeInTheDocument();
  });

  test("renders Contact section", () => {
    expect(screen.getByLabelText(/formulário de contato/i)).toBeInTheDocument();
  });

  test("renders Footer", () => {
    expect(screen.getByLabelText(/rodapé/i)).toBeInTheDocument();
  });
});
