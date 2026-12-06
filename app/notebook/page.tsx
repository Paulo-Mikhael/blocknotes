import DashboardSidebar from "../dashboard/UI/DashboardSidebar";
import NotebookWorkspace from "./UI/NotebookWorkspace";

export default function NotebookPage() {
  return (
    <div className="min-h-screen bg-background md:flex">
      <DashboardSidebar />
      <NotebookWorkspace />
    </div>
  );
}
