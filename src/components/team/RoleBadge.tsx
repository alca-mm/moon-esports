import { type Role } from '../../types/team';
import { RoleIcon } from '../ui/icons';

interface RoleBadgeProps {
  role: Role;
  substitute?: boolean;
}

export default function RoleBadge({ role, substitute }: RoleBadgeProps) {
  return (
    <span className="role-badge">
      <RoleIcon role={role} />
      {role}
      {substitute && <span className="role-badge__note"> (Substitute)</span>}
    </span>
  );
}
