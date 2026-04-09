import {
  BookOpen,
  CalendarDays,
  FlaskConical,
  GraduationCap,
  MapPin,
  Phone,
  Shield,
  Sparkles,
} from "lucide-react";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { AcademicsSection } from "@/components/sections/AcademicsSection";
import { AdmissionsSection } from "@/components/sections/AdmissionsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import type { DraggableCarouselItem } from "@/components/widgets/draggable-carousel";

const heroCarouselImages: DraggableCarouselItem[] = [
  {
    id: "img1",
    imageUrl: "/img/students.jpg",
    alt: "Students learning in classroom"
  },
  {
    id: "img2",
    imageUrl: "/img/classroom.webp",
    alt: "Modern classroom setup"
  },
  {
    id: "img3",
    imageUrl: "/img/library.jpg",
    alt: "School library"
  },
  {
    id: "img4",
    imageUrl: "/img/front.jpg",
    alt: "School building"
  },
  {
    id: "img5",
    imageUrl: "/img/with-trees.jpg",
    alt: "School campus with trees"
  }
];

export default function HomePage() {
  return (
    <div className="relative">
      <SiteHeader
        brandName="Vasavi Public School"
        tagline="Inspire. Explore. Achieve."
        nav={[
          { label: "About", href: "#about" },
          { label: "Academics", href: "#academics" },
          { label: "Admissions", href: "#admissions" },
          { label: "Events", href: "#events" },
          { label: "Contact", href: "#contact" },
        ]}
      />

      <main className="mx-auto max-w-7xl px-6 pb-24 pt-10">
        <HeroSection
          title="A modern school experience built around your child."
          description="We combine strong academics with creativity, sports, and life skills in a safe, student-first campus."
          carouselImages={heroCarouselImages}
        />

        <AboutSection
          title="Welcome to Vasavi Public School"
          description="Founded with a vision to nurture India's next generation, Vasavi Public School blends rigorous CBSE academics with holistic development — shaping confident, curious, and compassionate students."
          quote="We don't just teach subjects. We build people."
          imageUrl="/img/front.jpg"
          stats={[
            { value: "2005", label: "Est. Year" },
            { value: "1,200+", label: "Students" },
            { value: "80+", label: "Faculty" },
            { value: "4 Acres", label: "Campus" },
          ]}
          features={[
            {
              icon: BookOpen,
              title: "CBSE Academic Excellence",
              description:
                "Structured curriculum from Classes 1–12, with concept-first teaching, regular assessments, and consistent board results above 95%.",
            },
            {
              icon: GraduationCap,
              title: "Holistic Development",
              description:
                "Beyond textbooks — annual fests, inter-school competitions, performing arts, sports meet, and NCC/NSS programmes.",
            },
            {
              icon: CalendarDays,
              title: "Structured School Life",
              description:
                "Well-planned academic calendar, parent–teacher meetings, digital progress reports, and transparent fee schedules.",
            },
            {
              icon: Shield,
              title: "Safe & Inclusive Campus",
              description:
                "24/7 CCTV surveillance, GPS-tracked school buses, anti-bullying policy, and a dedicated student counsellor on campus.",
            },
          ]}
        />

        <AcademicsSection
          title="Academics"
          subtitle="CBSE curriculum — crafted for every stage of a child's journey."
          actionLabel="View Full Curriculum"
          programs={[
            {
              level: "01",
              title: "Primary School",
              classRange: "Classes 1 – 5",
              board: "CBSE",
              icon: Sparkles,
              description:
                "A joyful foundation stage focused on curiosity, language fluency, and early numeracy. Learning is hands-on, story-driven, and age-appropriate.",
              subjects: [
                "English",
                "Hindi",
                "Mathematics",
                "EVS",
                "General Knowledge",
                "Arts & Craft",
              ],
              highlights: [
                "Activity-based learning with smart classroom tools",
                "Weekly library & storytelling sessions",
                "Regular formative assessments (FA) per CBSE CCE pattern",
                "Dedicated homeroom teachers for pastoral care",
              ],
              stats: [
                { value: "200+", label: "Students" },
                { value: "5", label: "Class Levels" },
                { value: "15:1", label: "Student–Teacher" },
              ],
            },
            {
              level: "02",
              title: "Upper Primary",
              classRange: "Classes 6 – 8",
              board: "CBSE",
              icon: FlaskConical,
              description:
                "A critical transition stage introducing subject specialisation, lab practicals, and project-based inquiry — building depth alongside breadth.",
              subjects: [
                "English",
                "Hindi",
                "Sanskrit",
                "Mathematics",
                "Science",
                "Social Science",
                "Computer",
              ],
              highlights: [
                "Dedicated Science & Computer labs for practicals",
                "CBSE-aligned periodic tests + half-yearly examinations",
                "Inter-school Olympiad preparation (Maths, Science, English)",
                "Club activities: Robotics, Debate, Eco Club",
              ],
              stats: [
                { value: "180+", label: "Students" },
                { value: "3", label: "Class Levels" },
                { value: "20:1", label: "Student–Teacher" },
              ],
            },
            {
              level: "03",
              title: "Secondary & Sr. Secondary",
              classRange: "Classes 9 – 12",
              board: "CBSE",
              icon: GraduationCap,
              description:
                "Board-focused academics with stream choices in Science, Commerce & Humanities. Intensive coaching, mock boards, and career counselling are integrated.",
              subjects: [
                "Physics",
                "Chemistry",
                "Biology / CS",
                "Mathematics",
                "Accountancy",
                "Economics",
                "History",
              ],
              highlights: [
                "Class 10 & 12 CBSE Board results above 95% pass rate",
                "Streams: Science (PCM/PCB), Commerce, Humanities",
                "JEE / NEET / CUET foundation integrated into Class 11–12",
                "One-on-one career counselling & university guidance",
              ],
              stats: [
                { value: "95%+", label: "Board Pass Rate" },
                { value: "4", label: "Class Levels" },
                { value: "3", label: "Streams" },
              ],
            },
          ]}
        />

        <AdmissionsSection
          title="Admissions"
          description="Transparent process, timely updates, and dedicated support."
          primaryCta="Start Application"
          secondaryCta="Fees Structure"
          steps={["Apply Online", "Campus Visit", "Confirmation"]}
        />

        <EventsSection
          title="Upcoming Events"
          promoHeadline="Discover life beyond the classroom."
          promoBody="At Vasavi, every event is a chance to grow — from science exhibitions to sports days and cultural celebrations that bring our community together."
          promoCtaLabel="Explore Campus"
          promoImageUrl="/img/students.jpg"
          events={[
            {
              title: "Science Exhibition",
              day: "20",
              month: "APR",
              time: "9:00 am – 1:00 pm",
              location: "Main Hall, Campus A",
            },
            {
              title: "Annual Sports Day",
              day: "04",
              month: "MAY",
              time: "8:00 am – 5:00 pm",
              location: "Sports Ground",
            },
            {
              title: "Parent Orientation",
              day: "16",
              month: "MAY",
              time: "10:00 am – 12:00 pm",
              location: "Auditorium",
            },
          ]}
        />

        <ContactSection
          title="Contact"
          description="Reach out for admissions, visits, or general enquiries."
          items={[
            { icon: Phone, title: "Phone", value: "+91 90000 00000" },
            { icon: MapPin, title: "Address", value: "City Center, Hyderabad" },
          ]}
        />

        <SiteFooter brandName="Vasavi Public School" />
      </main>
    </div>
  );
}
