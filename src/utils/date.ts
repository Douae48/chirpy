const relativeTime = new Intl.RelativeTimeFormat("fr", { numeric: "auto" });

export function formatRelativeTime(
  iso: string,
  now: Date = new Date(),
): string {
  const seconds = (new Date(iso).getTime() - now.getTime()) / 1000;
  const elapsed = Math.abs(seconds);

  if (elapsed < 60) {
    return relativeTime.format(Math.trunc(seconds), "second");
  }

  if (elapsed < 3600) {
    return relativeTime.format(Math.trunc(seconds / 60), "minute");
  }

  if (elapsed < 86400) {
    return relativeTime.format(Math.trunc(seconds / 3600), "hour");
  }

  return relativeTime.format(Math.trunc(seconds / 86400), "day");
}