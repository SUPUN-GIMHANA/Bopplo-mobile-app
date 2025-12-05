import { useRouter } from 'expo-router';
import { useEffect } from 'react';

export const useSplashRedirect = () => {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/welcome/LoadingPage');
      // router.replace('screens/home/page');
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]); // Added router to dependencies array
};
