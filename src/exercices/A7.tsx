interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
}

interface UserCardProps {
  user: User;
}

interface UserIdentityProps {
  user: User;
}

interface UserActionsProps {
  userId: string;
}

function UserIdentity({ user }: UserIdentityProps) {
  return (
    <div>
      <img src={user.avatarUrl} alt="" width={48} height={48} />
      <div>
        <strong>{user.displayName}</strong>
        <p>@{user.username}</p>
        <p>{user.bio}</p>
      </div>
    </div>
  );
}

function UserActions({ userId }: UserActionsProps) {
  return (
    <div data-user-id={userId}>
      <button type="button">Suivre</button>
      <button type="button">Message</button>
    </div>
  );
}

export function UserCard({ user }: UserCardProps) {
  return (
    <article>
      <UserIdentity user={user} />
      <UserActions userId={user.id} />
    </article>
  );
}