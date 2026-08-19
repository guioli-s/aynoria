import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ContactActions } from "./ContactActions";

const email = "contato@aynoria.com";

describe("ContactActions", () => {
  it("exposes direct contact links", () => {
    render(<ContactActions email={email} githubUrl="https://github.com/guioli-s" />);

    expect(screen.getByRole("link", { name: "Escrever e-mail" })).toHaveAttribute("href", `mailto:${email}`);
    expect(screen.getByRole("link", { name: /Ver GitHub/ })).toHaveAttribute("target", "_blank");
  });

  it("copies the email and announces success", async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue(undefined);
    render(<ContactActions email={email} githubUrl="https://github.com/guioli-s" />);

    await user.click(screen.getByRole("button", { name: "Copiar e-mail" }));

    expect(writeText).toHaveBeenCalledWith(email);
    expect(screen.getByRole("status")).toHaveTextContent("E-mail copiado.");
  });

  it("announces a useful fallback when clipboard access fails", async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("clipboard unavailable"));
    render(<ContactActions email={email} githubUrl="https://github.com/guioli-s" />);

    await user.click(screen.getByRole("button", { name: "Copiar e-mail" }));

    expect(screen.getByRole("status")).toHaveTextContent("O endereço continua disponível ao lado.");
  });
});
