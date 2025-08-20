/** biome-ignore-all lint/a11y/useKeyWithClickEvents: true */
/** biome-ignore-all lint/a11y/noStaticElementInteractions: true*/

import React from "react"; 
import ChangeDetails from "./tab/settingsChange"; 
import ChangePassword from "./tab/passwordChange";


export default function SettingsTab() {
  const [activeTab, setActiveTab] = React.useState("editProfile");

  const tabs = [
    { id: "editProfile", label: "Edit Profile" },
    { id: "security", label: "Security" },
  ];

  return (
    <div className="w-auto p-2">
      <div className="w-full mx-auto bg-white">
        {/* Header Tabs */}
        <div className="flex">
          {tabs.map((tab) => (
            <div key={tab.id}>
              <div
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 cursor-pointer font-medium rounded-[8px] transition-colors duration-200 ${
                  activeTab === tab.id
                    ? "text-purple-600 shadow-[var(--shadow-lg-up)]"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.label}
              </div>
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="mt-4">
          {" "}
          {/* Added margin for content separation */}
          {activeTab === "editProfile" && <ChangeDetails />}
          {activeTab === "security" && (
            <ChangePassword></ChangePassword>
          )}{" "}
          {/* Placeholder for security tab content */}
        </div>
      </div>
    </div>
  );
}
