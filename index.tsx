import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/studybloom/Dashboard";
import { FocusTimer } from "@/components/studybloom/FocusTimer";
import { HabitTracker } from "@/components/studybloom/HabitTracker";
import { Header } from "@/components/studybloom/Header";
import { Hero } from "@/components/studybloom/Hero";
import { MoodGarden } from "@/components/studybloom/MoodGarden";
import { Reflection } from "@/components/studybloom/Reflection";
import { SoundStudio } from "@/components/studybloom/SoundStudio";
import { TodayNotes } from "@/components/studybloom/TodayNotes";
import { TodoList } from "@/components/studybloom/TodoList";
import { BloomProvider } from "@/components/studybloom/store";

const TITLE = "StudyBloom — Your Mood. Your Mind. Your Growth.";
const DESCRIPTION =
  "A calm study garden for students: mood check-ins, a habit tracker, a focus timer, nature sounds, to-dos, notes and daily reflection.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <BloomProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Header />
      <Hero />
      <main id="main" className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 sm:py-10">
        <MoodGarden />
        <Dashboard />
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <HabitTracker />
          <FocusTimer />
        </div>
        <SoundStudio />
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <TodoList />
          <TodayNotes />
        </div>
        <Reflection />
      </main>
      <footer className="border-t px-4 py-8 text-center text-sm text-muted-foreground">
        <p className="font-display text-base font-semibold text-foreground">StudyBloom 🌸</p>
        <p className="mt-1">Your Mood. Your Mind. Your Growth. Everything you add stays on this device.</p>
      </footer>
    </BloomProvider>
  );
}
