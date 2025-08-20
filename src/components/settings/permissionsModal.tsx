import { apiRequests } from '@/utils/http';
import { type FC, useState, useEffect } from 'react';
import  { Permission } from '../ui/permissionCheck';

enum AdminRole {
  SUPER_ADMINISTRATOR = 'super_administrator',
  CONTENT_MODERATOR = 'content_moderator',
  SENIOR_MODERATOR = 'senior_moderator',
  COMMUNITY_MANAGER = 'community_manager',
  COMPLIANCE_OFFICER = 'compliance_officer',
  AUTOMATION_ANALYST = 'automation_analyst'
}



interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: AdminRole|string;
  permissions: Permission[];
}

interface PermissionModalProps {
  isOpen: boolean;
  user: User|any;
  onClose: () => void;
  onSavePermissions: (userId: string, permissions: Permission[]) => void;
}

const PermissionModal: FC<PermissionModalProps> = ({ isOpen, user, onClose, onSavePermissions }) => {
  const [permissions, setPermissions] = useState<Permission[]>([]);

  // Initialize permissions when user changes
  useEffect(() => {
    if (user && user.permissions) {
      setPermissions(user.permissions);
    } else {
      setPermissions([]);
    }
  }, [user]);

  const permissionGroups: { [key: string]: Permission[] } = {
    "Super Administrator": [
      Permission.FULL_SYSTEM_ACCESS,
      Permission.ROLE_ASSIGNMENT,
      Permission.DISPUTE_RESOLUTION,
      Permission.AUDIT_LOG_ACCESS,
      Permission.CONFIGURATION_ACCESS
    ],
    "Content Moderator": [
      Permission.CONTENT_REVIEW,
      Permission.CONTENT_APPROVAL,
      Permission.CONTENT_REMOVAL,
      Permission.USER_SANCTIONS,
      Permission.BULK_ACTIONS
    ],
    "Senior Moderator": [
      Permission.AUDIT_TRAIL_REVIEW,
      Permission.SANCTION_HISTORY_ACCESS,
      Permission.COMPLEX_CASE_HANDLING,
      Permission.ESCALATION_MANAGEMENT
    ],
    "Community Manager": [
      Permission.USER_COMMUNICATION,
      Permission.CONTENT_STRATEGY,
      Permission.COMMUNITY_ANALYTICS,
      Permission.POLICY_GUIDANCE
    ],
    "Compliance Officer": [
      Permission.ENFORCEMENT_MONITORING,
      Permission.BIAS_DETECTION,
      Permission.GUIDELINE_COLLABORATION,
      Permission.TRAINING_MATERIALS
    ],
    "Automation & Systems Analyst": [
      Permission.ALERT_CONFIGURATION,
      Permission.ESCALATION_TRIGGERS,
      Permission.PATTERN_ANALYSIS,
      Permission.SYSTEM_PERFORMANCE
    ]
  };

  const handlePermissionChange = async (perm: Permission, checked: boolean) => {
    // Update state first
    const updatedPermissions = checked
      ? [...permissions, perm]
      : permissions.filter(p => p !== perm);

    // Set the new state
    setPermissions(updatedPermissions);

    // Send API request with updated permissions
    try {
      const response = await apiRequests.updateAdminPermissions(user?.id, updatedPermissions );
      console.log('API response:', response);
    } catch (error) {
      console.error('API error:', error);
      // Optionally revert state on error
      setPermissions(permissions);
    }
  };

  const handleSave = () => {
    if (user) {
      onSavePermissions(user.id, permissions);
    }
    onClose();
  };

  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 bg-gray-900/90 z-20 flex items-center justify-center transition-opacity duration-200 modal-enter-active">
      <div className="bg-white p-8 rounded-2xl w-1/2 shadow-2xl">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Manage Permissions for {user.firstName} {user.lastName}</h2>
        <div className="space-y-6 flex flex-wrap w-full justify-between">
          {Object.entries(permissionGroups).map(([group, perms]) => (
            <div key={group} className="w-1/3">
              <h3 className="text-sm font-semibold text-gray-800 mb-2">{group}</h3>
              <div className="space-y-2 pl-4">
                {perms.map(perm => (
                  <div key={perm} className="flex items-center">
                    <input 
                      type="checkbox"
                      checked={permissions.includes(perm)}
                      onChange={(e) => handlePermissionChange(perm, e.target.checked)}
                      className="h-5 w-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 transition-all duration-150"
                    />
                    <label className="ml-3 text-sm font-medium text-gray-700">
                      {perm.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, c => c.toUpperCase())}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-5 py-2.5 bg-gray-200 rounded-lg hover:bg-gray-300 transition-all duration-200 text-gray-700 font-medium"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave}
            className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-200"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default PermissionModal;