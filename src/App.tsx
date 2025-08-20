import { Routes, Route } from "react-router-dom";
import Login from "./screens/login";
import DashBoard from "./pages/dashboard";
import Layout from "@/components/main/layout";
import UsersTab from "./pages/users/users";
//import CompaniesTab from "./pages/companies/companies";
import PostsTab from "./pages/posts/posts";
import ContentModeration from "./pages/content/contentmoderation";
import SettingsTab from "./pages/settings/settings";
import UsersLayout from "./pages/users/userslayout";
import NewUsers from "./pages/users/newusers";
import UserDetailsPage from "./pages/users/usersdetails";
import PostsLayout from "./pages/posts/postslayout";
import NewPosts from "./pages/posts/newposts";
//import CompaniesLayout from "./pages/companies/companylayout";
//import NewCompannies from "./pages/companies/newcompanies";
import PostDetails from "./pages/posts/postsdetails";
//import CompanyDetails from "./pages/companies/companydetails";
import ContentModLayout from "./pages/content/contentlayout";
import ContentDetails from "./pages/content/contentdetails";

import LoadingPage from "./screens/loading";
import { AnimatePresence } from "framer-motion";
import { AnimatedRoute } from "./components/ui/pageTransition";
import { UserManagement } from "./pages/settings/accounts";
import SettingsLayout from "./pages/settings/settingsLayout";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PermissionRoute, { Permission } from "./components/ui/permissionCheck";
import LegalPageListing from "./pages/pages/listinglegal";
import LegalLayout from "./pages/pages/legal-layout";
import PageDetails from "./pages/pages/details/details-page";
import CreateNewPage from "./pages/pages/details/new-page";

// Animation variants for page transitions

function App() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const navigationEntry = performance.getEntriesByType(
      "navigation"
    )[0] as PerformanceNavigationTiming;
    if (navigationEntry?.type === "reload") {
      const validPathname = location.pathname.startsWith("/")
        ? location.pathname
        : "/";
      // Only navigate to /loading if not already there
      if (location.pathname !== "/loading") {
        navigate("/loading", {
          state: { nextRoute: validPathname },
          replace: true,
        });
      }
    }
  }, []);

  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route
          path="/login"
          element={
            <AnimatedRoute>
              <Login />
            </AnimatedRoute>
          }
        />

        <Route
          path="/"
          element={
            <AnimatedRoute>
              <LoadingPage></LoadingPage>
            </AnimatedRoute>
          }
        />

        <Route
          path="/loading"
          element={
            <AnimatedRoute>
              <PermissionRoute
                path="/loading"
                requiredPermissions={[]}
                element={<LoadingPage />}
              />
            </AnimatedRoute>
          }
        />

        <Route element={<Layout />}>
          <Route
            path="/dashboard"
            element={
              <AnimatedRoute>
                <DashBoard />
              </AnimatedRoute>
            }
          />
          <Route path="/users" element={<UsersLayout />}>
            <Route
              path="/users/"
              element={
                <AnimatedRoute>
                  <PermissionRoute
                    element={<UsersTab />}
                    requiredPermissions={[
                      Permission.SANCTION_HISTORY_ACCESS,
                      Permission.USER_SANCTIONS,
                      Permission.USER_COMMUNICATION,
                    ]}
                    path="/users/"
                  />
                </AnimatedRoute>
              }
            />
            <Route
              path="/users/details"
              element={
                <AnimatedRoute>
                  <PermissionRoute
                    element={<UserDetailsPage />}
                    requiredPermissions={[
                      Permission.USER_SANCTIONS,
                      Permission.USER_COMMUNICATION,
                      Permission.SANCTION_HISTORY_ACCESS,
                    ]}
                    path="/users/details"
                  />
                </AnimatedRoute>
              }
            />
            <Route
              path="/users/new"
              element={
                <AnimatedRoute>
                  <PermissionRoute
                    element={<NewUsers />}
                    requiredPermissions={[
                      Permission.ROLE_ASSIGNMENT,
                      Permission.FULL_SYSTEM_ACCESS,
                    ]}
                    path="/users/new"
                  />
                </AnimatedRoute>
              }
            />
          </Route>
          <Route path="/posts" element={<PostsLayout />}>
            <Route
              path="/posts/"
              element={
                <AnimatedRoute>
                  <PermissionRoute
                    element={<PostsTab />}
                    requiredPermissions={[
                      Permission.CONTENT_REVIEW,
                      Permission.CONTENT_APPROVAL,
                    ]}
                    path="/posts/"
                  />
                </AnimatedRoute>
              }
            />
            <Route
              path="/posts/details"
              element={
                <AnimatedRoute>
                  <PermissionRoute
                    element={<PostDetails />}
                    requiredPermissions={[
                      Permission.CONTENT_REVIEW,
                      Permission.CONTENT_APPROVAL,
                    ]}
                    path="/posts/details"
                  />
                </AnimatedRoute>
              }
            />
            <Route
              path="/posts/new"
              element={
                <AnimatedRoute>
                  <PermissionRoute
                    element={<NewPosts />}
                    requiredPermissions={[
                      Permission.CONTENT_STRATEGY,
                      Permission.USER_COMMUNICATION,
                    ]}
                    path="/posts/new"
                  />
                </AnimatedRoute>
              }
            />
          </Route>
          {/* <Route path="/companies" element={<CompaniesLayout />}>
                <Route
                  path="/companies/"
                  element={
                    <AnimatedRoute>
                      <CompaniesTab />
                    </AnimatedRoute>
                  }
                />
                <Route
                  path="/companies/details"
                  element={
                    <AnimatedRoute>
                      <CompanyDetails />
                    </AnimatedRoute>
                  }
                />
                <Route
                  path="/companies/new"
                  element={
                    <AnimatedRoute>
                      <NewCompannies />
                    </AnimatedRoute>
                  }
                />
              </Route> */}

          <Route path="/settings" element={<SettingsLayout />}>
            <Route
              path="/settings/"
              element={
                <AnimatedRoute>
                  <SettingsTab />
                </AnimatedRoute>
              }
            />
            <Route
              path="/settings/user-management"
              element={
                <AnimatedRoute>
                  <PermissionRoute
                    element={<UserManagement />}
                    requiredPermissions={[
                      Permission.ROLE_ASSIGNMENT,
                      Permission.FULL_SYSTEM_ACCESS,
                    ]}
                    path="/settings/user-management"
                  />
                </AnimatedRoute>
              }
            />
          </Route>
          <Route path="/content-moderation" element={<ContentModLayout />}>
            <Route
              path="/content-moderation/"
              element={
                <AnimatedRoute>
                  <PermissionRoute
                    element={<ContentModeration />}
                    requiredPermissions={[
                      Permission.CONTENT_REVIEW,
                      Permission.CONTENT_APPROVAL,
                      Permission.CONTENT_REMOVAL,
                    ]}
                    path="/content-moderation/"
                  />
                </AnimatedRoute>
              }
            ></Route>
            <Route
              path="/content-moderation/details/:id"
              element={
                <AnimatedRoute>
                  <PermissionRoute
                    element={<ContentDetails />}
                    requiredPermissions={[
                      Permission.CONTENT_REVIEW,
                      Permission.CONTENT_REMOVAL,
                      Permission.COMPLEX_CASE_HANDLING,
                    ]}
                    path="/content-moderation/details/:id"
                  />
                </AnimatedRoute>
              }
            ></Route>
          </Route>

          <Route path="/legal-page" element={<LegalLayout />}>
            <Route
              path="/legal-page/"
              element={
                <AnimatedRoute>
                  <PermissionRoute
                    element={<LegalPageListing />}
                    requiredPermissions={[]}
                    path="/legal-page/"
                  />
                </AnimatedRoute>
              }
            ></Route>
            <Route
              path="/legal-page/new"
              element={
                <AnimatedRoute>
                  <PermissionRoute
                    element={<CreateNewPage />}
                    requiredPermissions={[]}
                    path="/legal-page/new"
                  />
                </AnimatedRoute>
              }
            ></Route>

            <Route
              path="/legal-page/details"
              element={
                <AnimatedRoute>
                  <PermissionRoute
                    element={<PageDetails />}
                    requiredPermissions={[]}
                    path="/legal-page/details"
                  />
                </AnimatedRoute>
              }
            ></Route>
          </Route>
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default App; 
