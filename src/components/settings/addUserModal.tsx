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
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  adminRole: AdminRole;
  permissions: Permission[];
}

interface AddUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddUser: (user: User) => void;
  onAddFetchAdmins:()=>void;
}

const AddUserModal: FC<AddUserModalProps> = ({ isOpen, onClose, onAddUser,onAddFetchAdmins }) => {
  const [newUser, setNewUser] = useState<User>({ 
    firstName: "", 
    lastName: "", 
    email: "", 
    password: "",
    adminRole:AdminRole.CONTENT_MODERATOR, 
    permissions: [] 
  });
  const [error, setError] = useState<string>("");
  const [currentStep, setCurrentStep] = useState<1 | 2>(1);
  const [openGroups, setOpenGroups] = useState<{ [key: string]: boolean }>({}); 

  const roles = [
    { value: AdminRole.SUPER_ADMINISTRATOR, label: "Super Administrator" },
    { value: AdminRole.CONTENT_MODERATOR, label: "Content Moderator" },
    { value: AdminRole.SENIOR_MODERATOR, label: "Senior Moderator" },
    { value: AdminRole.COMMUNITY_MANAGER, label: "Community Manager" },
    { value: AdminRole.COMPLIANCE_OFFICER, label: "Compliance Officer" },
    { value: AdminRole.AUTOMATION_ANALYST, label: "Automation & Systems Analyst" }
  ];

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

  // Pre-select permissions based on adminRole
  useEffect(() => {
    const roleLabel = roles.find(role => role.value === newUser.adminRole)?.label;
    if (roleLabel && permissionGroups[roleLabel] && currentStep === 2 && newUser.permissions.length === 0) {
      setNewUser(prev => ({ ...prev, permissions: permissionGroups[roleLabel] }));
    }
  }, [newUser.adminRole, currentStep]);

  const formatPermissionLabel = (perm: Permission): string => {
    return perm
      .replace(/_/g, ' ')
      .toLowerCase()
      .replace(/\b\w/g, c => c.toUpperCase());
  };

  const toggleGroup = (group: string) => {
    setOpenGroups(prev => ({ ...prev, [group]: !prev[group] }));
  };

  const handlePermissionChange = (perm: Permission, checked: boolean) => {
    setNewUser(prev => ({
      ...prev,
      permissions: checked
        ? [...prev.permissions, perm].filter((v, i, a) => a.indexOf(v) === i)
        : prev.permissions.filter(p => p !== perm)
    }));
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      if (!newUser.firstName || !newUser.lastName || !newUser.email || !newUser.password) {
        setError("First name, last name, email, and password are required");
        return;
      }
      setError("");
      setCurrentStep(2);
    }
  };

  const handleAddUser = async () => {
    try {
      await apiRequests.createAdmin(newUser);
      onAddUser({ ...newUser });
      setNewUser({ 
        firstName: "", 
        lastName: "", 
        email: "", 
        password: "",
        adminRole: AdminRole.CONTENT_MODERATOR, 
        permissions: [] 
      });
      //fetch admins when we add new admin to the database
      onAddFetchAdmins()
      setError("");
      setOpenGroups({});
      setCurrentStep(1);
      onClose();
    } catch (error) {
      console.error('Failed to create user:', error);
      setError("Failed to create user. Please try again.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900/80 z-50 flex items-start justify-center pt-16 transition-opacity duration-300 ease-in-out">
      <div className="bg-white p-6 rounded-xl w-full max-w-2xl max-h-[80vh] overflow-y-auto shadow-2xl transform transition-all duration-300 scale-95 sm:scale-100">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Add New User</h2>
        <div className="flex justify-between mb-4">
          <div className={`flex-1 text-center py-2 ${currentStep === 1 ? 'border-b-2 border-indigo-600 text-indigo-600 font-semibold' : 'text-gray-500'}`}>
            Step 1: User Details
          </div>
          <div className={`flex-1 text-center py-2 ${currentStep === 2 ? 'border-b-2 border-indigo-600 text-indigo-600 font-semibold' : 'text-gray-500'}`}>
            Step 2: Permissions
          </div>
        </div>
        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {error}
          </div>
        )}
        <div className="space-y-6">
          {currentStep === 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                <input 
                  type="text" 
                  value={newUser.firstName}
                  onChange={(e) => setNewUser(prev => ({ ...prev, firstName: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 placeholder-gray-400"
                  placeholder="Enter first name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                <input 
                  type="text" 
                  value={newUser.lastName}
                  onChange={(e) => setNewUser(prev => ({ ...prev, lastName: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 placeholder-gray-400"
                  placeholder="Enter last name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input 
                  type="email" 
                  value={newUser.email}
                  onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 placeholder-gray-400"
                  placeholder="Enter email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input 
                  type="password" 
                  value={newUser.password}
                  onChange={(e) => setNewUser(prev => ({ ...prev, password: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 placeholder-gray-400"
                  placeholder="Enter password"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                <select 
                  value={newUser.adminRole}
                  onChange={(e) => setNewUser(prev => ({ ...prev, adminRole: e.target.value as AdminRole }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 bg-white"
                >
                  {roles.map(role => (
                    <option key={role.value} value={role.value}>{role.label}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
          {currentStep === 2 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Permissions</label>
              <div className="space-y-2">
                {Object.entries(permissionGroups).map(([group, perms]) => (
                  <div key={group} className="bg-gray-50 rounded-lg shadow-sm">
                    <button
                      type="button"
                      onClick={() => toggleGroup(group)}
                      className="w-full px-4 py-3 flex justify-between items-center text-sm font-semibold text-gray-800 hover:bg-gray-100 rounded-lg transition-all duration-200"
                      aria-expanded={openGroups[group] || false}
                      aria-controls={`permissions-${group}`}
                    >
                      {group}
                      <svg
                        className={`w-5 h-5 transform transition-transform duration-200 ${openGroups[group] ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    <div
                      id={`permissions-${group}`}
                      className={`overflow-hidden transition-all duration-300 ${openGroups[group] ? 'max-h-96' : 'max-h-0'}`}
                    >
                      <div className="p-4 space-y-2">
                        {perms.map(perm => (
                          <div key={perm} className="flex items-center">
                            <input 
                              type="checkbox"
                              id={`perm-${perm}`}
                              checked={newUser.permissions.includes(perm)}
                              onChange={(e) => handlePermissionChange(perm, e.target.checked)}
                              className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 transition-all duration-200"
                            />
                            <label htmlFor={`perm-${perm}`} className="ml-2 text-sm text-gray-700">
                              {formatPermissionLabel(perm)}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="mt-6 flex justify-between gap-3">
          <button 
            onClick={() => {
              if (currentStep === 1) {
                onClose();
              } else {
                setCurrentStep(1);
                setError("");
              }
            }}
            className="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all duration-200 font-medium"
          >
            {currentStep === 1 ? 'Cancel' : 'Back'}
          </button>
          <button 
            onClick={currentStep === 1 ? handleNextStep : handleAddUser}
            className="px-5 py-2 bg-gradient-to-r from-indigo-600 to-blue-500 text-white rounded-lg hover:from-indigo-700 hover:to-blue-600 transition-all duration-200 font-medium"
          >
            {currentStep === 1 ? 'Next' : 'Add User'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddUserModal;