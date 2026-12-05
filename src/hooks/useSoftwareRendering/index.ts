import { useEffect, useState } from "react";
import { RENDERING_ATTRIBUTE, isSoftwareRendered } from "@/utils/rendering";

/**
 * Flags software rendering once, after hydration, and mirrors it on <html> so
 * styles can drop effects that only a GPU makes cheap (see
 * `SOFTWARE_RENDERING_SELECTOR`). Browsers with a GPU are left untouched.
 */
const useSoftwareRendering = () => {
  const [isSoftware, setIsSoftware] = useState(false);

  useEffect(() => {
    if (!isSoftwareRendered()) return;

    const root = document.documentElement;
    root.setAttribute(RENDERING_ATTRIBUTE, "software");
    setIsSoftware(true);

    return () => {
      root.removeAttribute(RENDERING_ATTRIBUTE);
    };
  }, []);

  return isSoftware;
};

export default useSoftwareRendering;
