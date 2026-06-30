import { useEffect, useState } from "react";
import Badge from "./ui/Badge";
import Status from "./ui/Status";
import Alert from "./ui/Alert";
import Loading from "./ui/Loading";

interface HealthData {
  status: string;
  database: string;
  timestamp: string;
}

export default function HealthCheck() {
  const [health, setHealth] = useState<HealthData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetch("/api/health")
        .then((res) => {
          if (!res.ok)
            throw new Error(`HTTP ${String(res.status)}: Failed to reach API`);
          return res.json() as Promise<HealthData>;
        })
        .then((data) => {
          setHealth(data);
          setLoading(false);
        })
        .catch((err: unknown) => {
          setError(err instanceof Error ? err.message : String(err));
          setLoading(false);
        });
    }, 800);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="flex justify-center items-center min-h-screen p-5 overflow-hidden">
      <div className="w-full max-w-md animate-card-fade-in">
        <div className="rounded-2xl border border-white/[0.08] bg-panel p-10 shadow-glass backdrop-blur-[16px] saturate-[180%]">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="flex size-6 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-blue-400 text-sm font-extrabold text-white">
              ✓
            </div>
            <span className="font-outfit text-sm font-extrabold tracking-[0.15em] text-text-primary">
              APP_NAME
            </span>
          </div>

          <h1 className="mb-2 text-center font-outfit text-[28px] font-semibold tracking-[-0.02em] bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
            Environment Diagnostics
          </h1>
          <p className="mb-8 text-center text-sm font-light text-text-secondary">
            Monolith system & database state monitor
          </p>

          <div className="flex min-h-[120px] items-center justify-center">
            {loading && (
              <div className="flex w-full animate-state-transition flex-col items-center gap-4 text-sm text-text-secondary">
                <Loading variant="spinner" size="lg" className="text-primary" />
                <span>Verifying system architecture integrity...</span>
              </div>
            )}

            {error && (
              <div className="w-full animate-state-transition">
                <Badge
                  color="error"
                  className="mx-auto mb-6 flex w-max gap-2.5 px-4 py-2 text-sm font-semibold"
                >
                  <Status color="error" />
                  <span>System Offline</span>
                </Badge>
                <Alert
                  color="error"
                  className="rounded-xl text-sm leading-relaxed"
                >
                  <strong>Error details:</strong> {error}
                </Alert>
              </div>
            )}

            {health && (
              <div className="w-full animate-state-transition">
                <Badge
                  color="success"
                  className="mx-auto mb-6 flex w-max gap-2.5 px-4 py-2 text-sm font-semibold"
                >
                  <Status color="success" />
                  <span>System Operational</span>
                </Badge>

                <div className="mb-6 grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-gray-200 bg-white/60 p-3 text-center transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-sm">
                    <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.1em] text-text-muted">
                      Framework
                    </span>
                    <span className="text-sm font-semibold text-text-primary">
                      Rails 8.0 (API)
                    </span>
                  </div>
                  <div className="rounded-xl border border-gray-200 bg-white/60 p-3 text-center transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-sm">
                    <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.1em] text-text-muted">
                      Database
                    </span>
                    <span className="text-sm font-semibold text-text-primary">
                      {health.database.toUpperCase()}
                    </span>
                  </div>
                  <div className="rounded-xl border border-gray-200 bg-white/60 p-3 text-center transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-sm">
                    <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.1em] text-text-muted">
                      Compiler
                    </span>
                    <span className="text-sm font-semibold text-text-primary">
                      Vite Ruby (React TS)
                    </span>
                  </div>
                </div>

                <p className="text-center text-[11px] text-text-muted">
                  Last handshake:{" "}
                  {new Date(health.timestamp).toLocaleTimeString()}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
