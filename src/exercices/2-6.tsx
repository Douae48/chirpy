export function Notifications({ count }: { count: number }) {
  return <div>{count > 0 && <span>{count} notification(s)</span>}</div>;
}
