import React, { useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";
import { useSoftwareRendering } from "@/hooks";
import { useDictionary } from "@/i18n";

import * as S from "./styles";

export const DISMISSED_KEY = "rendering-notice-dismissed";

const wasDismissed = () => {
  try {
    return window.localStorage.getItem(DISMISSED_KEY) === "true";
  } catch {
    return false;
  }
};

const remember = () => {
  try {
    window.localStorage.setItem(DISMISSED_KEY, "true");
  } catch {
    // Storage blocked: the notice just comes back on the next visit.
  }
};

/** Shown only when the browser paints without a GPU; see useSoftwareRendering. */
const RenderingNotice: React.FC = () => {
  const isSoftware = useSoftwareRendering();
  const { ui } = useDictionary();
  const [isDismissed, setIsDismissed] = useState(true);

  useEffect(() => setIsDismissed(wasDismissed()), []);

  if (!isSoftware || isDismissed) return null;

  const dismiss = () => {
    remember();
    setIsDismissed(true);
  };

  return (
    <S.Notice role="status">
      <span>{ui.softwareRenderingNotice}</span>
      <S.Close type="button" aria-label={ui.dismissNotice} onClick={dismiss}>
        <IoClose aria-hidden size={14} />
      </S.Close>
    </S.Notice>
  );
};

export default RenderingNotice;
