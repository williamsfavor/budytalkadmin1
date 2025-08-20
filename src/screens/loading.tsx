import { useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import SpinningLoader from '@/components/ui/loader';
import Logo from '@/assets/budytalk.svg';
import { type AppDispatch, type RootState } from '@/store/store';
import { fetchPosts } from '@/store/posts/posts';
import { fetchUsers } from '@/store/users/userState';
import { initializeLinks } from '@/store/navbar/navslice';
import { useAuth } from '@/context/authcontext';

enum AdminRole {
  SUPER_ADMINISTRATOR = 'super_administrator',
  CONTENT_MODERATOR = 'content_moderator',
  SENIOR_MODERATOR = 'senior_moderator',
  COMMUNITY_MANAGER = 'community_manager',
  COMPLIANCE_OFFICER = 'compliance_officer',
  AUTOMATION_ANALYST = 'automation_analyst',
}

const LoadingPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const { postsLoadingData } = useSelector((state: RootState) => state.posts);
  const { isAuthenticated, isLoading, user } = useAuth();
  const hasNavigated = useRef(false);

  const userPermissions = user?.permissions ?? [];
  const isSuperAdmin = user?.role === AdminRole.SUPER_ADMINISTRATOR;

  // Get the intended route from location.state, default to /dashboard
  const nextRoute = (location.state as { nextRoute?: string } | null)?.nextRoute || '/dashboard';

  useEffect(() => {
    if (hasNavigated.current) return;

    if (!isLoading && !isAuthenticated) {
      hasNavigated.current = true;
      navigate('/login', { replace: true });
    } else if (!isLoading && isAuthenticated) {
      console.log(user);
      dispatch(fetchPosts({ page: 1 }));
      dispatch(fetchUsers({ page: 1 }));
    }
  }, [dispatch, navigate, isAuthenticated, isLoading]);

  useEffect(() => {
    if (hasNavigated.current) return;

    if (postsLoadingData === false) {
      hasNavigated.current = true;
      navigate(nextRoute, { replace: true });
    } else if (postsLoadingData === true) {
      // Stay on loading page
    } else {
      console.error('Error loading posts');
      hasNavigated.current = true;
      navigate('/', { replace: true });
    }
  }, [postsLoadingData, navigate, nextRoute]);

  useEffect(() => {
    dispatch(initializeLinks({ userPermissions, isSuperAdmin }));
  }, [userPermissions, isSuperAdmin, dispatch]);

  return (
    <div className="relative w-full h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full">
        <svg
          className="w-full h-24"
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0 50C240 10 480 90 720 50C960 10 1200 90 1440 50V100H0V50Z"
            fill="url(#wave-gradient)"
          >
            <animate
              attributeName="d"
              values="
                M0 50C240 10 480 90 720 50C960 10 1200 90 1440 50V100H0V50Z;
                M0 50C240 90 480 10 720 50C960 90 1200 10 1440 50V100H0V50Z;
                M0 50C240 10 480 90 720 50C960 10 1200 90 1440 50V100H0V50Z"
              dur="8s"
              repeatCount="indefinite"
            />
          </path>
          <defs>
            <linearGradient id="wave-gradient" x1="0" y1="0" x2="1440" y2="100">
              <stop offset="0%" stopColor="rgba(99, 102, 241, 0.3)" />
              <stop offset="100%" stopColor="rgba(168, 85, 247, 0.3)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative flex flex-col items-center space-y-6 p-10 rounded-2xl bg-white bg-opacity-80 backdrop-blur-xl shadow-2xl border border-gray-100 z-10">
        <div className="w-[150px]">
          <img src={Logo} alt="BuddyTalk Logo" />
        </div>
        <SpinningLoader />
        <h1 className="font-bold text-3xl text-gray-800 tracking-tight">
          Loading Dashboard
        </h1>
        <p className="text-base text-gray-500 animate-pulse font-medium">
          Preparing your insights...
        </p>
      </div>
    </div>
  );
};

export default LoadingPage;