import { Check } from "lucide-react";
import { useId, useState } from "react";

export default function ChangeDetails(){
    const nameId = useId();
const usernameId = useId();
const emailId = useId();
const passwordId = useId();
const addressId = useId();
const countryId = useId();

  const [formData, setFormData] = useState({
    name: 'Jack Reynold',
    username: 'jackReynold12',
    email: 'jackReynold12@gmail.com',
    password: '••••••••••',
    address: 'Kampala, Uganda',
    country: 'Uganda'
  });

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

    return(
        <>
            {/* Profile Content */}
            <div className="p-8">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Profile Picture Section */}
              <div className="flex-shrink-0">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover"
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
  
              {/* Form Fields */}
              <div className="flex flex-col w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Your Name */}
                  <div className='px-12'>
                    <label htmlFor={nameId} className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id={nameId}
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-600"
                    />
                  </div>
  
                  {/* User Name */}
                  <div className='px-12'>
                    <label htmlFor={usernameId} className="block text-sm font-medium text-gray-700 mb-2">
                      User Name
                    </label>
                    <input
                      type="text"
                      id={usernameId}
                      value={formData.username}
                      onChange={(e) => handleInputChange('username', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-600"
                    />
                  </div>
  
                  {/* Email */}
                  <div className='px-12'>
                    <label htmlFor={emailId} className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id={emailId}
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-600"
                    />
                  </div>
  
                  
                  <div className='px-12'>
                    <label htmlFor={passwordId} className="block text-sm font-medium text-gray-700 mb-2">
                      Password
                    </label>
                    <input
                      type="password"
                      id={passwordId}
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-600"
                    />
                  </div>
  
                  {/* Permanent Address */}
                  <div className='px-12'>
                    <label htmlFor={addressId} className="block text-sm font-medium text-gray-700 mb-2">
                      Permanent Address
                    </label>
                    <input
                      type="text"
                      id={addressId}
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-600"
                    />
                  </div>
  
                  {/* Country */}
                  <div className='px-12'>
                    <label htmlFor={countryId} className="block text-sm font-medium text-gray-700 mb-2">
                      Country
                    </label>
                    <select
                      value={formData.country}
                      id={countryId}
                      onChange={(e) => handleInputChange('country', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-600 bg-white"
                    >
                      <option value="Uganda">Uganda</option>
                      <option value="Kenya">Kenya</option>
                      <option value="Tanzania">Tanzania</option>
                      <option value="Rwanda">Rwanda</option>
                    </select>
                  </div>
                </div>
  
                {/* Save Button */}
                <div className="mt-8 flex justify-end pr-12">
                  <button type="button" className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-12 rounded-md transition-colors duration-200">
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
    );
}