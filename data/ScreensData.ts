import { ImageSourcePropType } from "react-native";

export interface Screen {
    title: string;
    heading: string;
    subtext: string;
    image: ImageSourcePropType;
}
export interface OnboardingState {
    screens: Screen[];
    currentIndex: number;
    buttonsSwapped: boolean;
}

export const InitialState: OnboardingState = {
  currentIndex: 0,
  buttonsSwapped: false,
  screens: [
    {
      title: 'Travel Your Way',
      heading: 'Personalize your journey based on your interests and preferences.',
      subtext:
        'Tailor your travel experience with customized recommendations, curated itineraries, and personalized tips based on your unique preferences.',
      image: require('../assets/images/LoadingPage01.png'),
    },
    {
      title: 'Discover the World with Us!',
      heading: 'Connect, explore, and share your travel stories.',
      subtext:
        'Join a global community of travelers, discover new destinations, and share unforgettable moments through stories and experiences.',
      image: require('../assets/images/LoadingPage02.png'),
    },
    {
      title: 'Share Your Adventures',
      heading: 'Post your experiences, follow fellow travelers, and stay inspired.',
      subtext:
        'Share your travel moments, connect with like-minded explorers, and discover inspiring stories from fellow adventurers around the globe!',
      image: require('../assets/images/LoadingPage03.png'),
    },
    {
      title: 'Connect with Travelers Globally',
      heading: 'Join communities, find local guides, and meet travel enthusiasts.',
      subtext:
        'Connect with vibrant travel communities, discover local guides, and make new friends who share your passion for exploration.',
      image: require('../assets/images/LoadingPage04.png'),
    },
    {
      title: 'Seamless Planning',
      heading: 'Book flights, accommodations, and tours with just a few taps.',
      subtext:
        'Effortlessly plan your trips by booking flights, stays, and exciting tours, all in one place with simple navigation.',
      image: require('../assets/images/LoadingPage05.png'),
    },
    {
      title: "Let's Start Your Journey!",
      heading: 'Sign up to unlock the world of travel.',
      subtext:
        'Create your profile to access personalized travel tips, exclusive deals, and a vibrant community of global explorers.',
      image: require('../assets/images/LoadingPage06.png'),
    },
  ],
};