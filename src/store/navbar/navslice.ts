import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// Enum for permissions (same as in AddUserModal)
export enum Permission {
  FULL_SYSTEM_ACCESS = 'full_system_access',
  ROLE_ASSIGNMENT = 'role_assignment',
  DISPUTE_RESOLUTION = 'dispute_resolution',
  AUDIT_LOG_ACCESS = 'audit_log_access',
  CONFIGURATION_ACCESS = 'configuration_access',
  CONTENT_REVIEW = 'content_review',
  CONTENT_APPROVAL = 'content_approval',
  CONTENT_REMOVAL = 'content_removal',
  USER_SANCTIONS = 'user_sanctions',
  BULK_ACTIONS = 'bulk_actions',
  AUDIT_TRAIL_REVIEW = 'audit_trail_review',
  SANCTION_HISTORY_ACCESS = 'sanction_history_access',
  COMPLEX_CASE_HANDLING = 'complex_case_handling',
  ESCALATION_MANAGEMENT = 'escalation_management',
  USER_COMMUNICATION = 'user_communication',
  CONTENT_STRATEGY = 'content_strategy',
  COMMUNITY_ANALYTICS = 'community_analytics',
  POLICY_GUIDANCE = 'policy_guidance',
  ENFORCEMENT_MONITORING = 'enforcement_monitoring',
  BIAS_DETECTION = 'bias_detection',
  GUIDELINE_COLLABORATION = 'guideline_collaboration',
  TRAINING_MATERIALS = 'training_materials',
  ALERT_CONFIGURATION = 'alert_configuration',
  ESCALATION_TRIGGERS = 'escalation_triggers',
  PATTERN_ANALYSIS = 'pattern_analysis',
  SYSTEM_PERFORMANCE = 'system_performance'
}



// Interface for SubLinks
interface SubLinks {
  name: string;
  componentKey?: string;
  active: boolean;
  link: string;
  requiredPermissions?: Permission[]; // Add required permissions for filtering
}

// Interface for LinkInterface
interface LinkInterface {
  name: string;
  componentKey: string;
  active: boolean;
  link: string;
  dropdown?: boolean | null;
  sublinks?: Array<SubLinks>;
  requiredPermissions?: Permission[]; // Add required permissions for filtering
}

// Interface for NavState
interface NavState {
  links: LinkInterface[];
}


// Initial links with permissions
const getInitialLinks = (userPermissions: Permission[], isSuperAdmin: boolean): Array<LinkInterface> => {
  const allLinks: Array<LinkInterface> = [
    {
      name: "Dashboard",
      componentKey: "DashboardIcon",
      active: false,
      link: "/dashboard",
      dropdown: false,
      requiredPermissions: [],
    },

    // {
    //   name: "Users",
    //   componentKey: "GroupIcon",
    //   active: false,
    //   link: "/users",
    //   dropdown: false,
    //   requiredPermissions: [Permission.SANCTION_HISTORY_ACCESS, Permission.USER_SANCTIONS, Permission.USER_COMMUNICATION],
    //   sublinks: [
    //     {
    //       name: "All Users",
    //       link: "/users/",
    //       active: false,
    //       requiredPermissions: [Permission.SANCTION_HISTORY_ACCESS, Permission.USER_SANCTIONS, Permission.USER_COMMUNICATION],
    //     },
    //     {
    //       name: "New Users",
    //       link: "/users/new",
    //       active: false,
    //       requiredPermissions: [Permission.ROLE_ASSIGNMENT, Permission.FULL_SYSTEM_ACCESS],
    //     },
    //   ],
    // },
    // {
    //   name: "Posts",
    //   componentKey: "FeedIcon",
    //   active: false,
    //   link: "/posts",
    //   dropdown: false,
    //   requiredPermissions: [Permission.CONTENT_REVIEW, Permission.CONTENT_APPROVAL],
    //   sublinks: [
    //     {
    //       name: "All Posts",
    //       link: "/posts/",
    //       active: false,
    //       requiredPermissions: [Permission.CONTENT_REVIEW, Permission.CONTENT_APPROVAL],
    //     },
    //     {
    //       name: "New Posts",
    //       link: "/posts/new",
    //       active: false,
    //       requiredPermissions: [Permission.CONTENT_STRATEGY, Permission.USER_COMMUNICATION],
    //     },
    //   ],
    // },
    // {
    //   name: "Content Moderation",
    //   componentKey: "ContentIcon",
    //   active: false,
    //   link: "/content-moderation",
    //   dropdown: false,
    //   requiredPermissions: [Permission.CONTENT_REVIEW, Permission.CONTENT_APPROVAL, Permission.CONTENT_REMOVAL],
    // },
    {
      name: "Page",
      componentKey: "PageIcon",
      active: false,
      link: "/legal-page",
      dropdown: false,
      requiredPermissions: [],
    },
    {
      name: "Settings",
      componentKey: "SettingsIcon",
      active: false,
      link: "/settings",
      dropdown: false,
      requiredPermissions: [],
      sublinks: [
        {
          name: "Account Management",
          link: "/settings/",
          active: false,
          requiredPermissions: [],
        },
        {
          name: "User Management",
          link: "/settings/user-management",
          active: false,
          requiredPermissions: [Permission.ROLE_ASSIGNMENT, Permission.FULL_SYSTEM_ACCESS],
        },
        
      ],
    },
  ];

  // Filter links based on permissions
  return allLinks
    .map(link => ({
      ...link,
      // Include link if user is SUPER_ADMINISTRATOR or has all required permissions
      active: false,
      dropdown: link.dropdown ?? false,
      sublinks: link.sublinks
        ? link.sublinks.filter(sublink =>
            isSuperAdmin || (sublink.requiredPermissions ?? []).every(perm => userPermissions.includes(perm))
          )
        : undefined,
    }))
    .filter(link =>
      isSuperAdmin ||
      (link.requiredPermissions ?? []).every(perm => userPermissions.includes(perm)) ||
      (link.sublinks && link.sublinks.length > 0) // Keep parent link if it has accessible sublinks
    );
};

// Initial state with empty links (will be populated on user load)
const initialState: NavState = {
  links: [],
};

const navSlice = createSlice({
  name: "nav",
  initialState,
  reducers: {
    updateActiveLinks: (state, action: PayloadAction<string>) => {
      state.links = state.links.map((link) => {
        const isParentActive =
          link.sublinks?.some((sublink) =>
            action.payload.startsWith(sublink.link)
          ) || action.payload.startsWith(link.link);

        return {
          ...link,
          active: isParentActive,
          dropdown: isParentActive ? true : link.dropdown ?? false,
        };
      });
    },
    toggleDropdown: (state, action: PayloadAction<string>) => {
      state.links = state.links.map((link) => {
        if (link.link === action.payload && link.sublinks) {
          return {
            ...link,
            dropdown: !link.dropdown,
          };
        }
        return link;
      });
    },
    initializeLinks: (state, action: PayloadAction<{ userPermissions: Permission[], isSuperAdmin: boolean }>) => {
      state.links = getInitialLinks(action.payload.userPermissions, action.payload.isSuperAdmin);
    },
  },
});

export const { updateActiveLinks, toggleDropdown, initializeLinks } = navSlice.actions;
export default navSlice.reducer;

