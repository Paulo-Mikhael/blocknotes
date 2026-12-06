import ActivityAndSchedule from "./UI/ActivityAndSchedule";
import CoursesSection from "./UI/CoursesSection";
import DashboardHeader from "./UI/DashboardHeader";
import DashboardSidebar from "./UI/DashboardSidebar";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <main className="min-w-0 px-4 pt-5 pb-8 sm:px-6 md:ml-[218px] md:px-8 lg:px-10">
        <div className="mx-auto max-w-[1320px]">
          <DashboardHeader />
          <div className="space-y-6 pt-5">
            <CoursesSection />
            <ActivityAndSchedule />
          </div>
        </div>
      </main>
    </div>
  );
}
