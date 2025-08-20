import React from 'react';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  permissions: string[];
}

interface UserTableProps {
  users: User[];
  onRemoveUser: (id: string) => void;
  onEditPermissions: (user: User) => void;
}

const UserAccountTable: React.FC<UserTableProps> = ({ users, onRemoveUser, onEditPermissions }) => {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="hidden md:grid md:grid-cols-[2fr_2fr_2fr_2fr_1fr] gap-4 bg-primary text-white pl-6 rounded-xl py-4 px-2 font-semibold text-sm tracking-wider shadow-md">
        <div>Name</div>
        <div>Email</div>
        <div>Role</div>
        <div>Permissions</div>
        <div>Actions</div>
      </div>

      {/* User Cards */}
      <div className="space-y-1">
        {users.map((user ) => (
          <div
            key={user.id}
            className="rounded-[8px] bg-gray-50 p-6 px-2 md:grid md:grid-cols-[2fr_2fr_2fr_2fr_1fr] gap-4 items-center transition-all duration-200 hover:bg-gray-100"
          >
            {/* Name */}
            <div className="flex items-center space-x-3 mb-3 md:mb-0">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-blue-400 flex items-center justify-center text-white font-semibold text-lg">
                {user.firstName.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-gray-900 font-medium text-base">{user.firstName} {user.lastName}</p>
                <p className="text-gray-500 text-sm md:hidden">Name</p>
              </div>
            </div>

            {/* Email */}
            <div className="mb-3 md:mb-0">
              <p className="text-gray-600 text-base">{user.email}</p>
              <p className="text-gray-500 text-sm md:hidden">Email</p>
            </div>

            {/* Role */}
            <div className="mb-3 md:mb-0">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  user.role === 'super_administrator'
                    ? 'bg-green-400 text-white'
                    : user.role === 'content_moderator'
                    ? 'bg-blue-100 text-blue-800'
                    : user.role === 'senior_moderator'
                    ? 'bg-purple-100 text-purple-800'
                    : user.role === 'community_manager'
                    ? 'bg-green-100 text-green-800'
                    : user.role === 'compliance_officer'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-gray-100 text-red-800'
                }`}
              >
                {user.role}
              </span>
              <p className="text-gray-500 text-sm md:hidden">Role</p>
            </div>

            {/* Permissions */}
            <div className="mb-3 md:mb-0">
              <div className="flex flex-wrap gap-2">
                {user.permissions.length > 0 ? (
                  user.permissions.slice(0, 2).map(perm => (
                    <span
                      key={perm}
                      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 group relative"
                    >
                      {perm}
                      <span className="absolute hidden group-hover:block bg-gray-800 text-white text-xs rounded py-1 px-2 -top-8 left-1/2 transform -translate-x-1/2 z-10">
                        {perm}
                      </span>
                    </span>
                  ))
                ) : (
                  <span className="text-gray-500 text-sm">None</span>
                )}
                {user.permissions.length > 2 && (
                  <span className="text-indigo-600 text-sm font-medium cursor-pointer" onClick={() => onEditPermissions(user)}>
                    +{user.permissions.length - 2} more
                  </span>
                )}
                {user.permissions.length <= 2 && (
                  <button
                    onClick={() => onEditPermissions(user)}
                    className="text-indigo-600 hover:text-indigo-800 font-medium text-sm ml-2"
                  >
                    Edit
                  </button>
                )}
              </div>
              <p className="text-gray-500 text-sm md:hidden">Permissions</p>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => onEditPermissions(user)}
                className="text-indigo-600 hover:text-indigo-800 transition-colors duration-150"
                title="Edit Permissions"
              >
                <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button
                onClick={() => onRemoveUser(user.id)}
                className="text-red-500 hover:text-red-700 transition-colors duration-150"
                title="Remove User"
              >
                <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <p className="text-gray-500 text-sm md:hidden">Actions</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserAccountTable;