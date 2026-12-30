import { render, screen } from '@testing-library/react';
import { type Role } from '../../types/team';
import RoleBadge from './RoleBadge';

describe('RoleBadge', () => {
  it('adds the note for a substitute only', () => {
    const { rerender } = render(<RoleBadge role="Support" />);
    expect(screen.queryByText('(Substitute)')).not.toBeInTheDocument();
    rerender(<RoleBadge role="Support" substitute />);
    expect(screen.getByText('(Substitute)')).toBeInTheDocument();
  });

  it('renders label and icon for every supported role', () => {
    const roles: Role[] = ['Top', 'Jungle', 'Mid', 'ADC', 'Support'];

    for (const role of roles) {
      const { container, unmount } = render(<RoleBadge role={role} />);
      expect(screen.getByText(role)).toBeInTheDocument();
      expect(container.querySelector('path')).toHaveAttribute('d');
      unmount();
    }
  });
});
