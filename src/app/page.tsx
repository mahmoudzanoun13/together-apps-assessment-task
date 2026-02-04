import { Suspense } from "react";
import MetricsBar from "@/components/MetricsBar";
import ActivityList from "@/components/ActivityList";
import FilterBar from "@/components/FilterBar";
import { getActivities } from "@/lib/data";

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function DashboardPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q : "";
  const category =
    typeof params.category === "string" ? params.category : "all";

  const activities = await getActivities();

  return (
    <main className="min-h-screen bg-gray-50/30 py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            Enterprise Dashboard
          </h1>
          <p className="text-gray-500 mt-2">
            Real-time system metrics and activity log
          </p>
        </header>

        <section className="mb-12">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            System Health
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
          </h2>
          <Suspense fallback={<MetricsSkeleton />}>
            <MetricsBar />
          </Suspense>
        </section>

        <section>
          <div className="flex flex-col mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Activity Monitor
            </h2>
          </div>

          <FilterBar />

          <Suspense fallback={<ActivitySkeleton />}>
            <ActivityList
              initialActivities={activities}
              search={q}
              category={category}
            />
          </Suspense>
        </section>
      </div>
    </main>
  );
}

function MetricsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="bg-white p-4 rounded-xl border border-gray-100 h-24 animate-pulse"
        />
      ))}
    </div>
  );
}

function ActivitySkeleton() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm h-[400px] animate-pulse" />
  );
}
