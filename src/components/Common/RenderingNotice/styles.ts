import styled from "styled-components";

export const Notice = styled.div`
  position: fixed;
  right: 12px;
  bottom: 12px;
  z-index: 10;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  max-width: min(320px, calc(100vw - 24px));
  padding: 10px 8px 10px 14px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  background: rgba(5, 7, 8, 0.94);
  color: #d4d4d4;
  font-size: 12px;
  line-height: 1.45;
`;

export const Close = styled.button`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 999px;
  color: #a3a3a3;
  cursor: pointer;
  transition: color 200ms ease-out;

  &:hover,
  &:focus-visible {
    color: #ffffff;
  }
`;
