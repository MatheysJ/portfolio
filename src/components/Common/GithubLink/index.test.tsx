import React from "react";
import { render, screen } from "@testing-library/react";
import { CONTACT } from "@/constants/contact";
import { LocaleProvider } from "@/i18n";

import GithubLink from ".";

const renderIn = (locale: "pt-BR" | "en") =>
  render(
    <LocaleProvider locale={locale}>
      <GithubLink />
    </LocaleProvider>,
  );

describe("GithubLink", () => {
  it("opens the GitHub profile in a new tab", () => {
    renderIn("en");

    const link = screen.getByRole("link", { name: /GitHub/ });
    expect(link).toHaveAttribute("href", CONTACT.github.href);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer");
  });

  it("labels the link in the current language", () => {
    renderIn("pt-BR");

    expect(
      screen.getByRole("link", { name: "Perfil no GitHub (abre em nova aba)" }),
    ).toBeVisible();
  });
});
