import AddUserModal from "@/components/settings/addUserModal";
import PermissionModal from "@/components/settings/permissionsModal";
import UserAccountTable from "@/components/settings/usersTable";
import TableSkeleton from "@/components/ui/tableSkeleton";
import { apiRequests } from "@/utils/http";

import React, { useCallback, useEffect, useState } from "react";

interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: string;
    permissions: string[];
  }
  
  const UserManagement: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [showAddModal, setShowAddModal] = useState<boolean>(false);
    const [showPermissionModal, setShowPermissionModal] = useState<User | null>(null);
    const [adminLoading,setAdminLoading] = useState<boolean>(true);
  
    // const availablePermissions: string[] = [
    //   "full_access",
    //   "override",
    //   "audit_logs",
    //   "assign_roles",
    //   "resolve_disputes",
    //   "review_content",
    //   "apply_sanctions",
    //   "bulk_actions",
    //   "review_audit_trails",
    //   "handle_escalations",
    //   "receive_alerts",
    //   "communicate_users",
    //   "guide_strategy",
    //   "access_analytics",
    //   "monitor_trends",
    //   "collaborate_guidelines",
    //   "configure_automation",
    //   "analyze_patterns",
    //   "recommend_improvements"
    // ];
  
    const addUser = (newUser: User) => {
      setUsers([...users, newUser]);
    };
  
    const removeUser = (id: string) => {
      setUsers(users.filter(user => user.id !== id));
    };
  
      const updatePermissions = (userId: string, newPermissions: string[]) => {
      setUsers(users.map(user => 
        user.id === userId ? { ...user, permissions: newPermissions } : user
      ));
    };

    const fetchAdmins = useCallback(async ()=>{
               setAdminLoading(true);
      const response = await apiRequests.getAdmins();

      setUsers(response.data.data.map((user: any) => ({
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.adminRole,
        permissions: user.adminData?.permissions ?? []
      })));
      setAdminLoading(false);
    },[]);


    useEffect(() => {
      fetchAdmins();
    }, []);
  
    return (
      <div className="min-h-screen bg-gradient-to-br p-6 ">
        <div className=" mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-extrabold text-primary2 tracking-tight">User Management</h1>
            <button 
              onClick={() => setShowAddModal(true)}
              className="bg-primary text-white px-5 py-2.5 cursor-pointer rounded-full flex items-center gap-2 hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-md"
            >
              <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add User
            </button>
          </div>

  
         
         {
        adminLoading?<TableSkeleton></TableSkeleton>:  
         <UserAccountTable 
            users={users} 
            onRemoveUser={removeUser} 
            onEditPermissions={setShowPermissionModal} 
          />
         } 
  
          <AddUserModal 
            isOpen={showAddModal} 
            onClose={() => setShowAddModal(false)} 
            onAddUser={()=>addUser} 
            onAddFetchAdmins={fetchAdmins}
          />
  
          <PermissionModal 
            isOpen={!!showPermissionModal} 
            user={showPermissionModal} 
            onClose={() => setShowPermissionModal(null)} 
            onSavePermissions={updatePermissions} 
          />
        </div>
      </div>
    );
  };
  
  // Error Boundary Component
  class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
    state = { hasError: false };
  
    static getDerivedStateFromError() {
      return { hasError: true };
    }
  
    render() {
      if (this.state.hasError) {
        return <h1 className="text-red-600 text-center mt-10">Something went wrong. Please refresh the page.</h1>;
      }
      return this.props.children;
    }
  }
  
  export { UserManagement, ErrorBoundary };