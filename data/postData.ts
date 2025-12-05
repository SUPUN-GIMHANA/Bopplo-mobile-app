export interface Post {
  id: number;
  name: string;
  time: string;
  postHead: string;
  text: string;
  image_video: any[];
  profile: any;
  likes: number;
  comments: number;
  shares: number;
}

export const posts: Post[] = [
  {
    id: 0,
    name: "Supun Gimhana",
    time: "12 min ago",
    postHead: "Keep moving forward 🚀",
    text: "Sometimes in life, we find ourselves unsure of where we're going, questioning our choices, and feeling lost. But being lost in the right direction means that even without a clear map, we're still moving forward — learning, growing, and discovering new parts of ourselves along the way. It's about trusting the journey...",
    image_video: [
      require("../assets/images/Homepage/p3.jpg"),
      require("../assets/images/Homepage/p7.jpg"),
      require("../assets/images/Homepage/p6.jpg"),
      require("../assets/images/Homepage/p10.jpg"),
    ],
    profile: require("../assets/images/Homepage/image3.png"),
    likes: 124,
    comments: 23,
    shares: 7
  },
  {
    id: 1,
    name: "Sunet Navoda",
    time: "20 min ago",
    postHead: "Embrace the unknown 🌍✨",
    text: "Every day is a new opportunity to grow, learn, and chase our dreams. Challenges shape us into stronger individuals. Embrace the unknown and find beauty in becoming.",
    image_video: [
      require("../assets/images/Homepage/p5.jpg"),
      require("../assets/images/Homepage/p7.jpg"),
      require("../assets/images/Homepage/p4.jpg"),
    ],
    profile: require("../assets/images/Homepage/image2.png"),
    likes: 89,
    comments: 15,
    shares: 3
  },
  {
    id: 2,
    name: "Kavindu Kalhara",
    time: "31 min ago",
    postHead: "Step by step, success is built 🛤️",
    text: "Success isn't about always knowing the way, but about continuing forward with courage and passion. You don't have to see the whole path—just take the next step.",
    image_video: [
      require("../assets/images/Homepage/p4.jpg"),
      require("../assets/images/Homepage/p5.jpg"),
      require("../assets/images/Homepage/p5.jpg"),
      require("../assets/images/Homepage/p3.jpg"),
    ],
    profile: require("../assets/images/Homepage/image6.png"),
    likes: 156,
    comments: 42,
    shares: 12
  },
];