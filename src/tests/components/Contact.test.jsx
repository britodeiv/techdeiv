import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Contact from "../../components/Contact";

describe("Contact component", () => {
  beforeEach(() => {
    render(<Contact />);
  });

  test("renders input fields and button", () => {
    expect(screen.getByLabelText(/nome/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/mensagem/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /solicitar automação/i })
    ).toBeInTheDocument();
  });

  test("accepts user input", () => {
    const nameInput = screen.getByLabelText(/nome/i);
    const emailInput = screen.getByLabelText(/email/i);
    const messageInput = screen.getByLabelText(/mensagem/i);

    fireEvent.change(nameInput, { target: { value: "Teste" } });
    fireEvent.change(emailInput, { target: { value: "teste@email.com" } });
    fireEvent.change(messageInput, { target: { value: "Mensagem de teste" } });

    expect(nameInput).toHaveValue("Teste");
    expect(emailInput).toHaveValue("teste@email.com");
    expect(messageInput).toHaveValue("Mensagem de teste");
  });

  test("validates email format and shows error", () => {
    const emailInput = screen.getByLabelText(/email/i);
    const button = screen.getByRole("button", { name: /solicitar automação/i });

    fireEvent.change(emailInput, { target: { value: "emailinvalido" } });
    fireEvent.click(button);

    expect(screen.getByText(/formato de email inválido/i)).toBeInTheDocument();
  });
});
