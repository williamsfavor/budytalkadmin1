import { useState } from 'react';

export default function ChangePassword() {
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: ''
  });

  const handleInputChange = (field: 'currentPassword' | 'newPassword', value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen p-6">
      <div className="w-full mx-auto bg-white  p-8">
        {/* Header */}
        <h1 className="text-lg font-semibold text-gray-900 mb-8">Change Password</h1>

        {/* Form */}
        <div className="space-y-6">
          {/* Current Password */}
          <div className='w-[60%]'>
            <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700 mb-3">
              Current Password
            </label>
            <input
              type="password"
              value={formData.currentPassword}
              onChange={(e) => handleInputChange('currentPassword', e.target.value)}
              placeholder="••••••••••"
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-600 placeholder-gray-400"
            />
          </div>

          {/* New Password */}
          <div className='w-[60%]'>
            <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-3">
              New Password
            </label>
            <input
              type="password"
              value={formData.newPassword}
              onChange={(e) => handleInputChange('newPassword', e.target.value)}
              placeholder="••••••••••"
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-600 placeholder-gray-400"
            />
          </div>

          {/* Change Password Button */}
          <div className="flex justify-end pt-4">
            <button type="button" className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2.5 px-6 rounded-md transition-colors duration-200">
              Change Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}