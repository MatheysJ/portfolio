import styled, { css } from "styled-components";

import { pillItem, pillSurface } from "../Pill/styles";

export const Nav = styled.nav`
  ${pillSurface}
`;

export const Option = styled.a<{ $isActive: boolean }>`
  ${pillItem}

  ${({ $isActive }) =>
    $isActive &&
    css`
      color: #000000;
      background: #5eead4;

      &:hover {
        color: #000000;
      }
    `}
`;
