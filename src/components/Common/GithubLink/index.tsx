import React from "react";
import { FaGithubAlt } from "react-icons/fa";
import { CONTACT } from "@/constants/contact";
import { useDictionary } from "@/i18n";

import * as S from "./styles";

const GithubLink: React.FC = () => {
  const { ui } = useDictionary();

  return (
    <S.Surface>
      <S.Link
        href={CONTACT.github.href}
        target="_blank"
        rel="noreferrer"
        title={ui.githubTooltip}
        aria-label={ui.githubLinkLabel}
      >
        <FaGithubAlt aria-hidden="true" focusable="false" />
        GitHub
      </S.Link>
    </S.Surface>
  );
};

export default GithubLink;
