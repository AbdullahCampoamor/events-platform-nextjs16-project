export interface Event {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: Event[] = [
  {
    title: "AWS re:Invent 2026",
    image: "/images/event1.png",
    slug: "aws-reinvent-2026",
    location: "Las Vegas, NV",
    date: "Nov 30 – Dec 4, 2026",
    time: "8:30 AM – 6:00 PM",
  },
  {
    title: "GitHub Universe 2026",
    image: "/images/event2.png",
    slug: "github-universe-2026",
    location: "San Francisco, CA",
    date: "Oct 28–29, 2026",
    time: "9:00 AM – 5:30 PM",
  },
  {
    title: "React Summit 2026",
    image: "/images/event3.png",
    slug: "react-summit-2026",
    location: "Amsterdam, Netherlands",
    date: "June 12, 2026",
    time: "9:30 AM – 6:00 PM",
  },
  {
    title: "Google I/O 2026",
    image: "/images/event4.png",
    slug: "google-io-2026",
    location: "Mountain View, CA",
    date: "May 19–20, 2026",
    time: "10:00 AM – 5:00 PM",
  },
  {
    title: "HackMIT 2026",
    image: "/images/event5.png",
    slug: "hackmit-2026",
    location: "Cambridge, MA",
    date: "Sep 19–20, 2026",
    time: "10:00 AM – 10:00 AM",
  },
  {
    title: "KubeCon + CloudNativeCon Europe 2026",
    image: "/images/event6.png",
    slug: "kubecon-cloudnativecon-europe-2026",
    location: "Amsterdam, Netherlands",
    date: "March 23–26, 2026",
    time: "8:00 AM – 6:00 PM",
  },
];
