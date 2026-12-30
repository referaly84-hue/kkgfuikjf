export interface DiagnosticCheckResult {
  name: string;
  ok: boolean;
  durationMs: number;
  detail?: string;
}

export interface DiagnosticSuiteResult {
  id: string;
  title: string;
  description: string;
  passed: number;
  failed: number;
  durationMs: number;
  checks: DiagnosticCheckResult[];
}

export interface DiagnosticSuiteDef {
  id: string;
  title: string;
  description: string;
  checks: Array<{
    name: string;
    run: (baseUrl: string) => void | Promise<void>;
  }>;
}

export async function withIsolatedServer(
  app: any,
  fn: (baseUrl: string) => Promise<void>
): Promise<void> {
  const server = app.listen(0, "127.0.0.1");
  server.keepAliveTimeout = 100;
  try {
    await new Promise<void>((resolve, reject) => {
      server.once("listening", () => resolve());
      server.once("error", reject);
    });
    const addr = server.address();
    const port = addr && typeof addr === "object" ? addr.port : 0;
    await fn(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise<void>((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        clearTimeout(forceTimer);
        resolve();
      };
      const forceTimer = setTimeout(() => {
        try {
          if (typeof server.closeAllConnections === "function") server.closeAllConnections();
        } catch {}
        finish();
      }, 250);
      if (typeof forceTimer.unref === "function") forceTimer.unref();
      try {
        if (typeof server.closeIdleConnections === "function") server.closeIdleConnections();
      } catch {}
      try {
        server.close(() => finish());
      } catch {
        finish();
      }
    });
  }
}
