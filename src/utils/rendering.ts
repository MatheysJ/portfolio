export const RENDERING_ATTRIBUTE = "data-rendering";

/** Prefix for styles that only apply while the page is painted without a GPU. */
export const SOFTWARE_RENDERING_SELECTOR = `html[${RENDERING_ATTRIBUTE}="software"]`;

// Renderers that draw on the CPU: Chrome's SwiftShader (used when hardware
// acceleration is off), Mesa's llvmpipe/softpipe and Windows' Basic Render Driver.
const SOFTWARE_RENDERER =
  /swiftshader|llvmpipe|softpipe|basic render|software/i;

const getRenderer = (gl: WebGLRenderingContext) => {
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  return String(
    gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) ?? "",
  );
};

const release = (gl: WebGLRenderingContext) =>
  gl.getExtension("WEBGL_lose_context")?.loseContext();

/**
 * Best guess at whether the browser is painting without a GPU, e.g. Chrome with
 * "Use graphics acceleration when available" turned off. WebGL is only a probe:
 * `failIfMajorPerformanceCaveat` makes the browser refuse a context it would
 * have to emulate on the CPU.
 */
export const isSoftwareRendered = (): boolean => {
  // Without WebGL at all (SSR, jsdom, very old browsers) there is nothing to go by.
  if (typeof window === "undefined" || !("WebGLRenderingContext" in window)) {
    return false;
  }

  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl", {
      failIfMajorPerformanceCaveat: true,
    });

    if (!gl) return true;

    const isSoftware = SOFTWARE_RENDERER.test(getRenderer(gl));
    release(gl);
    return isSoftware;
  } catch {
    return false;
  }
};
