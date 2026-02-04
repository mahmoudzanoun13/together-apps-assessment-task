"use client";

import { Activity } from "@/types";
import ActivityItem from "./ActivityItem";
import { useOptimistic, useTransition, useMemo } from "react";
import { dismissActivity } from "@/actions/dismiss-activity";
import { cn } from "@/lib/utils";

interface ActivityListProps {
  initialActivities: Activity[];
  search: string;
  category: string;
}

export default function ActivityList({
  initialActivities,
  search,
  category,
}: ActivityListProps) {
  const [optimisticActivities, removeOptimisticActivity] = useOptimistic(
    initialActivities,
    (state, id: string) => state.filter((a) => a.id !== id),
  );

  const [isPending, startTransition] = useTransition();

  const filteredActivities = useMemo(() => {
    return optimisticActivities.filter((a) => {
      const matchesSearch =
        a.message.toLowerCase().includes(search.toLowerCase()) ||
        a.user.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "all" || a.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [optimisticActivities, search, category]);

  const handleDismiss = async (id: string) => {
    startTransition(() => {
      removeOptimisticActivity(id);
    });
    await dismissActivity(id);
  };

  if (filteredActivities.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
        <p className="text-gray-400 font-medium">No activities found</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm divide-y divide-gray-100 overflow-hidden">
      <div className="p-4 border-b border-gray-100 flex items-center justify-between">
        <h2 className="font-bold text-gray-900">Recent Activities</h2>
        <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full font-semibold">
          {filteredActivities.length} items
        </span>
      </div>
      <div
        className={cn(
          "max-h-[600px] overflow-y-auto transition-opacity",
          isPending && "opacity-50",
        )}
      >
        {filteredActivities.map((activity) => (
          <ActivityItem
            key={activity.id}
            activity={activity}
            onDismiss={handleDismiss}
          />
        ))}
      </div>
    </div>
  );
}
