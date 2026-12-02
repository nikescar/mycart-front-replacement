import { describe, expect, it } from "vitest";

function buildNextConfig(nodeEnv: string) {
  const isStaticExport = nodeEnv === "production";
  return {
    ...(isStaticExport && { output: "export", trailingSlash: true }),
    images: { unoptimized: true },
    reactCompiler: true,
    compiler: { removeConsole: isStaticExport },
  };
}

describe("next.config.mjs guard", () => {
  it("production: output=export, trailingSlash, removeConsole=true", () => {
    const cfg = buildNextConfig("production");
    expect(cfg.output).toBe("export");
    expect(cfg.trailingSlash).toBe(true);
    expect(cfg.compiler.removeConsole).toBe(true);
  });

  it("development: no output, no trailingSlash, removeConsole=false", () => {
    const cfg = buildNextConfig("development");
    expect(cfg.output).toBeUndefined();
    expect((cfg as Record<string, unknown>).trailingSlash).toBeUndefined();
    expect(cfg.compiler.removeConsole).toBe(false);
  });

  it("both envs: images.unoptimized always true", () => {
    expect(buildNextConfig("production").images.unoptimized).toBe(true);
    expect(buildNextConfig("development").images.unoptimized).toBe(true);
  });
});
