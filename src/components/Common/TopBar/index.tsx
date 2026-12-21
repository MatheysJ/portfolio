import React from "react";

import GithubLink from "../GithubLink";
import LocaleSwitcher from "../LocaleSwitcher";

import * as S from "./styles";

const TopBar: React.FC = () => (
  <S.Bar>
    <GithubLink />
    <LocaleSwitcher />
  </S.Bar>
);

export default TopBar;
