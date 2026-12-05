import { isSoftwareRendered } from "./rendering";

const DEBUG_INFO = { UNMASKED_RENDERER_WEBGL: 0x9246 };

const fakeContext = (renderer: string) => ({
  RENDERER: 0x1f01,
  getExtension: (name: string) =>
    name === "WEBGL_debug_renderer_info"
      ? DEBUG_INFO
      : { loseContext: jest.fn() },
  getParameter: () => renderer,
});

const mockWebGL = (context: unknown) => {
  Object.defineProperty(window, "WebGLRenderingContext", {
    configurable: true,
    value: function WebGLRenderingContext() {},
  });
  return jest
    .spyOn(HTMLCanvasElement.prototype, "getContext")
    .mockReturnValue(context as RenderingContext);
};

describe("isSoftwareRendered", () => {
  afterEach(() => {
    jest.restoreAllMocks();
    delete (window as Partial<Window & { WebGLRenderingContext: unknown }>)
      .WebGLRenderingContext;
  });

  it("assumes a GPU when the browser has no WebGL to probe", () => {
    expect(isSoftwareRendered()).toBe(false);
  });

  it("reports a GPU renderer as hardware", () => {
    const getContext = mockWebGL(
      fakeContext("ANGLE (NVIDIA, NVIDIA GeForce RTX 3060 Direct3D11)"),
    );

    expect(isSoftwareRendered()).toBe(false);
    expect(getContext).toHaveBeenCalledWith("webgl", {
      failIfMajorPerformanceCaveat: true,
    });
  });

  it("reports software when the browser refuses a context it would emulate", () => {
    mockWebGL(null);

    expect(isSoftwareRendered()).toBe(true);
  });

  it.each([
    "ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero)), SwiftShader driver)",
    "llvmpipe (LLVM 15.0.7, 256 bits)",
    "ANGLE (Microsoft, Microsoft Basic Render Driver Direct3D11)",
  ])("recognises the CPU renderer %s", (renderer) => {
    mockWebGL(fakeContext(renderer));

    expect(isSoftwareRendered()).toBe(true);
  });
});
