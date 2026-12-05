import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { LocaleProvider } from "@/i18n";
import { isSoftwareRendered } from "@/utils/rendering";

import RenderingNotice, { DISMISSED_KEY } from ".";

jest.mock("@/utils/rendering", () => ({
  ...jest.requireActual("@/utils/rendering"),
  isSoftwareRendered: jest.fn(),
}));

const mockedIsSoftware = isSoftwareRendered as jest.Mock;

const renderNotice = async () => {
  await act(async () => {
    render(
      <LocaleProvider locale="pt-BR">
        <RenderingNotice />
      </LocaleProvider>,
    );
  });
};

describe("RenderingNotice", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute("data-rendering");
  });

  it("stays hidden when the browser renders with a GPU", async () => {
    mockedIsSoftware.mockReturnValue(false);
    await renderNotice();

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(document.documentElement).not.toHaveAttribute("data-rendering");
  });

  it("suggests hardware acceleration when rendering in software", async () => {
    mockedIsSoftware.mockReturnValue(true);
    await renderNotice();

    expect(screen.getByRole("status")).toHaveTextContent(
      "aceleração de hardware",
    );
    expect(document.documentElement).toHaveAttribute(
      "data-rendering",
      "software",
    );
  });

  it("can be dismissed for good", async () => {
    mockedIsSoftware.mockReturnValue(true);
    await renderNotice();

    fireEvent.click(screen.getByRole("button", { name: "Fechar aviso" }));

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(window.localStorage.getItem(DISMISSED_KEY)).toBe("true");
  });

  it("does not come back once dismissed", async () => {
    window.localStorage.setItem(DISMISSED_KEY, "true");
    mockedIsSoftware.mockReturnValue(true);
    await renderNotice();

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});
