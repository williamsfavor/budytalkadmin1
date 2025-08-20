import {  type JSX } from 'react';
import {  Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from "@/store/store" // Adjust path to your Redux store types
import { useAuth } from '@/context/authcontext';
import LoadingPage from '@/screens/loading';


export enum Permission {
  // Super Administrator permissions
  FULL_SYSTEM_ACCESS = 'full_system_access',
  ROLE_ASSIGNMENT = 'role_assignment',
  DISPUTE_RESOLUTION = 'dispute_resolution',
  AUDIT_LOG_ACCESS = 'audit_log_access',
  CONFIGURATION_ACCESS = 'configuration_access',
  
  // Content Moderator permissions
  CONTENT_REVIEW = 'content_review',
  CONTENT_APPROVAL = 'content_approval',
  CONTENT_REMOVAL = 'content_removal',
  USER_SANCTIONS = 'user_sanctions',
  BULK_ACTIONS = 'bulk_actions',
  
  // Senior Moderator permissions
  AUDIT_TRAIL_REVIEW = 'audit_trail_review',
  SANCTION_HISTORY_ACCESS = 'sanction_history_access',
  COMPLEX_CASE_HANDLING = 'complex_case_handling',
  ESCALATION_MANAGEMENT = 'escalation_management',
  
  // Community Manager permissions
  USER_COMMUNICATION = 'user_communication',
  CONTENT_STRATEGY = 'content_strategy',
  COMMUNITY_ANALYTICS = 'community_analytics',
  POLICY_GUIDANCE = 'policy_guidance',
  
  // Compliance Officer permissions
  ENFORCEMENT_MONITORING = 'enforcement_monitoring',
  BIAS_DETECTION = 'bias_detection',
  GUIDELINE_COLLABORATION = 'guideline_collaboration',
  TRAINING_MATERIALS = 'training_materials',
  
  // Automation Analyst permissions
  ALERT_CONFIGURATION = 'alert_configuration',
  ESCALATION_TRIGGERS = 'escalation_triggers',
  PATTERN_ANALYSIS = 'pattern_analysis',
  SYSTEM_PERFORMANCE = 'system_performance'
}

enum AdminRole {
  SUPER_ADMINISTRATOR = 'super_administrator',
  CONTENT_MODERATOR = 'content_moderator',
  SENIOR_MODERATOR = 'senior_moderator',
  COMMUNITY_MANAGER = 'community_manager',
  COMPLIANCE_OFFICER = 'compliance_officer',
  AUTOMATION_ANALYST = 'automation_analyst'
}



interface ProtectedRouteProps {
  element: JSX.Element;
  requiredPermissions: Permission[];
  path: string;
}


const PermissionRoute: React.FC<ProtectedRouteProps> = ({ element, requiredPermissions }) => {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return <LoadingPage />; // Show loading page during async validation
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const userPermissions = user?.permissions ?? [];
  const isSuperAdmin = user?.role === AdminRole.SUPER_ADMINISTRATOR;
  const hasRequiredPermissions =
    isSuperAdmin || requiredPermissions.every((perm) => userPermissions.includes(perm));

  if (!hasRequiredPermissions) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{element}</>
};

export default PermissionRoute