import { useState } from "react";

export function LikeButton() {
  const [like, setLike] = useState({ count: 0, byMe: false });

  function toggle() {
    setLike((previous) => ({
      byMe: !previous.byMe,
      count: previous.count + (previous.byMe ? -1 : 1),
    }));
  }

  return <button type="button" aria-pressed={like.byMe} onClick={toggle}>{like.byMe ? "♥" : "♡"} {like.count}</button>;
}
