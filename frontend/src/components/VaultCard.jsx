import React from 'react';
import PropTypes from 'prop-types';
import { Badge } from '../ui/Badge';

const VaultCard = ({ vault }) => {
  return (
    <div
      className={`rounded-lg overflow-hidden shadow-md border-2 border-${vault.theme}-100 hover:shadow-lg transition-all duration-300`}
    >
      {/* Cover Image */}
      <div
        className="h-40 bg-cover bg-center"
        style={{ backgroundImage: `url(${vault.coverImage})` }}
      ></div>

      {/* Vault Details */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 mb-2">{vault.name}</h3>
        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
          <span>{vault.memberCount} {vault.memberCount === 1 ? 'Member' : 'Members'}</span>
          <span>{vault.memoryCount} {vault.memoryCount === 1 ? 'Memory' : 'Memories'}</span>
        </div>
        <Badge variant="secondary" className="px-3 py-1">
          Last Activity: {vault.lastActivity}
        </Badge>
      </div>
    </div>
  );
};

VaultCard.propTypes = {
  vault: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    memberCount: PropTypes.number.isRequired,
    memoryCount: PropTypes.number.isRequired,
    coverImage: PropTypes.string.isRequired,
    theme: PropTypes.string.isRequired,
    lastActivity: PropTypes.string.isRequired,
  }).isRequired,
};

export default VaultCard;