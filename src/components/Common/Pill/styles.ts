import { css } from "styled-components";
import { SOFTWARE_RENDERING_SELECTOR } from "@/utils/rendering";

// Shared look of the floating controls in the top bar (language, GitHub).
export const pillSurface = css`
  display: flex;
  gap: 2px;
  padding: 3px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 999px;
  background: rgba(5, 7, 8, 0.72);
  backdrop-filter: blur(6px);
  font-size: 12px;
  letter-spacing: 0.06em;
  transition: border-color 200ms ease-out;

  &:hover,
  &:focus-within {
    border-color: rgba(255, 255, 255, 0.3);
  }

  /* The blur is redone on the CPU for every frame the cube moves behind it. */
  ${SOFTWARE_RENDERING_SELECTOR} & {
    background: rgba(5, 7, 8, 0.94);
    backdrop-filter: none;
  }
`;

export const pillItem = css`
  display: inline-flex;
  align-items: center;
  min-width: 36px;
  min-height: 28px;
  justify-content: center;
  padding: 0 10px;
  border-radius: 999px;
  color: #a3a3a3;
  transition:
    color 200ms ease-out,
    background 200ms ease-out;

  &:hover {
    color: #ffffff;
  }

  &:focus-visible {
    outline: 2px solid #2dd4bf;
    outline-offset: 2px;
  }
`;
