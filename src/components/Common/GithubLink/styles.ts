import styled from "styled-components";

import { pillItem, pillSurface } from "../Pill/styles";

export const Surface = styled.div`
  ${pillSurface}
`;

export const Link = styled.a`
  ${pillItem}
  gap: 6px;

  svg {
    flex-shrink: 0;
    width: 14px;
    height: 14px;
  }
`;
