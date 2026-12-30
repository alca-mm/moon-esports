import { type Role } from '../../types/teams';
import { RoleIcon } from '../ui/icons';

interface RoleBadgeProps {
  role: Role;
}

export default function RoleBadge({ role }: RoleBadgeProps) {
  return (
    <span className={`role-badge role-badge--${role}`}>
      <RoleIcon role={role} />
      {role}
    </span>
  );
}
