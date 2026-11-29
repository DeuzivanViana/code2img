/**
 * Saves a file to the user's device.
 * When the page runs inside a host that exposes `window.claude.use("downloads")`
 * (sandboxed frames block normal downloads), it uses that; otherwise it falls
 * back to a regular <a download> click.
 */
interface DownloadsApi {
  save(req: { filename: string; data: Blob }): Promise<unknown>;
}
interface HostBridge {
  use(name: string): Promise<unknown>;
}

let hostDownloads: Promise<DownloadsApi | null> | null = null;

function getHostDownloads(): Promise<DownloadsApi | null> {
  const bridge = (window as unknown as { claude?: HostBridge }).claude;
  if (!bridge?.use) return Promise.resolve(null);
  hostDownloads ??= bridge.use("downloads").then((ns) => (ns as DownloadsApi | null) ?? null).catch(() => null);
  return hostDownloads;
}

// Resolve early so the click handler can call `save` without extra waiting.
queueMicrotask(() => void getHostDownloads());

export async function saveFile(filename: string, blob: Blob): Promise<"saved" | "declined"> {
  const host = await getHostDownloads();
  if (host) {
    try {
      await host.save({ filename, data: blob });
      return "saved";
    } catch (err) {
      if ((err as { code?: string })?.code === "declined") return "declined";
      throw err;
    }
  }
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return "saved";
}
