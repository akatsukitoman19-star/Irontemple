import { Trainer, Program, PricePlan, Testimonial, GalleryItem } from "./types";

export const PROGRAMS: Program[] = [
  {
    id: "weight-training",
    title: "Weight Training",
    description: "Develop pure strength, increase density, and master Olympic-grade compound lifts under disciplined guidance.",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
    iconName: "Dumbbell"
  },
  {
    id: "fat-loss",
    title: "Fat Loss",
    description: "High-intensity fat cremation protocols combined with modern conditioning workouts to sculpt lean definition fast.",
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=600&q=80",
    iconName: "Flame"
  },
  {
    id: "bodybuilding",
    title: "Bodybuilding",
    description: "Hypertrophy-focused training targeting symmetry, mass, and aesthetic muscle alignment for the ultimate physique.",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600&q=80",
    iconName: "Shield"
  },
  {
    id: "cardio",
    title: "Cardio",
    description: "Enhance VO2 max, elevate baseline cardiovascular efficiency, and expand core stamina with dynamic aerobic challenges.",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=600&q=80",
    iconName: "Heart"
  },
  {
    id: "crossfit",
    title: "CrossFit",
    description: "Functional high-velocity performance tests mixing gymnastics, powerlifting, and explosive athletic endurance circuits.",
    image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=600&q=80",
    iconName: "Zap"
  },
  {
    id: "personal-training",
    title: "Personal Training",
    description: "Elite 1-on-1 private coaching designed around your physiological profile, genetic metrics, and specific targets.",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80",
    iconName: "Trophy"
  }
];

export const TRAINERS: Trainer[] = [
  {
    id: "alex-hunter",
    name: "Alex Hunter",
    specialty: "Powerlifting & Hypertrophy",
    experience: "8+ Years Experience",
    image: "https://images.pexels.com/photos/32695885/pexels-photo-32695885.jpeg",
    socials: {
      instagram: "https://instagram.com",
      twitter: "https://twitter.com",
      facebook: "https://facebook.com"
    }
  },
  {
    id: "aryan-kapoor",
    name: "Aryan Kapoor",
    specialty: "CrossFit & Athletic Conditioning",
    experience: "6+ Years Experience",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&h=800&q=80",
    socials: {
      instagram: "https://instagram.com",
      twitter: "https://twitter.com",
      facebook: "https://facebook.com"
    }
  },
  {
    id: "sofia-khan",
    name: "Sofia Khan",
    specialty: "Kettlebell & Metabolic Fat Loss",
    experience: "7+ Years Experience",
    image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=600&h=800&q=80",
    socials: {
      instagram: "https://instagram.com",
      twitter: "https://twitter.com",
      facebook: "https://facebook.com"
    }
  }
];

export const PLANS: PricePlan[] = [
  {
    id: "basic",
    name: "Basic Plan",
    price: "29",
    period: "/mo",
    features: [
      "Access to Gym Floor & Standard Weights",
      "Locker Room & High-Speed Shower Access",
      "Free High-Speed Wi-Fi Zone",
      "1 Complementary Baseline Fitness Evaluation",
      "Full Equipment Orientation Tour"
    ],
    highlighted: false,
    buttonText: "Start Basic Route"
  },
  {
    id: "pro",
    name: "Pro House Plan",
    price: "59",
    period: "/mo",
    features: [
      "24/7 Global Access & Gym Entrance",
      "Unlimited Access to Group Fitness Classes",
      "1 Private Personal Training Session per Month",
      "Custom Macro & Nutrition Meal Planner",
      "Premium Sauna & Cold Plunge Lounges",
      "Free In-Gym Electro-hydration Shakes"
    ],
    highlighted: true,
    buttonText: "Join Pro House"
  },
  {
    id: "elite",
    name: "Elite Beast Plan",
    price: "99",
    period: "/mo",
    features: [
      "Full Pro Level Access & Multi-Gym Entry",
      "4 Private 1-on-1 Personal Training Credits",
      "Custom InBody Biometric Body Scans Monthly",
      "Unlimited Recovery Lounge & Massage Therapy",
      "VIP Private Dedicated Locker & Laundry Plan",
      "Priority Access to Guest Seminars/Clinics"
    ],
    highlighted: false,
    buttonText: "Claim Elite Status"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "review-1",
    name: "Marcus Aurelius",
    role: "Powerlifter",
    content: "IRON HOUSE completely redefined my standard for gym culture. The red glowing atmosphere matches the absolute focus inside. Coach Alex fixed my bench pattern in 15 minutes.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "review-2",
    name: "Aisha Verma",
    role: "CrossFit Competitor",
    content: "Outstanding premium facilities with state of the art equipment. The CrossFit community here pushes everyone to failure. Aryan's energy is highly contagious!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "review-3",
    name: "James Chen",
    role: "Executive Member",
    content: "The Pro plan provides unmatched luxury. Pristine steam chambers, premium clean weights, and elite private recovery lockers. It has helped me hit peak conditioning.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: "gal-1",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
    title: "Heavy Barbell Platform",
    category: "Powerlifting"
  },
  {
    id: "gal-2",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80",
    title: "Core Sledgehammer Workout",
    category: "Conditioning"
  },
  {
    id: "gal-3",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80",
    title: "Prime Lifting Machines",
    category: "Elite Equipment"
  },
  {
    id: "gal-4",
    image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=800&q=80",
    title: "Endurance Battle Ropes",
    category: "CrossFit"
  },
  {
    id: "gal-5",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80",
    title: "Dumbbell Strength Rack",
    category: "Strength Area"
  },
  {
    id: "gal-6",
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=800&q=80",
    title: "Dynamic Kettlebell Training",
    category: "Metabolic Cardio"
  }
];
