"use client";

import { Activity } from "@/types";
import { formatTimeAgo, cn } from "@/lib/utils";
import Image from "next/image";
import { XCircle, CheckCircle, AlertTriangle, Info } from "lucide-react";

interface ActivityItemProps {
  activity: Activity;
  onDismiss: (id: string) => void;
}

const icons = {
  info: Info,
  warning: AlertTriangle,
  success: CheckCircle,
  error: XCircle,
};

const colors = {
  info: "text-blue-500 bg-blue-50",
  warning: "text-amber-500 bg-amber-50",
  success: "text-emerald-500 bg-emerald-50",
  error: "text-red-500 bg-red-50",
};

export default function ActivityItem({
  activity,
  onDismiss,
}: ActivityItemProps) {
  const Icon = icons[activity.type];

  return (
    <div className="group flex items-start space-x-4 p-4 hover:bg-gray-50 transition-colors border-b last:border-0 border-gray-100">
      <div className="relative w-10 h-10 shrink-0">
        <Image
          src={activity.user.avatar}
          alt={activity.user.name}
          fill
          className="rounded-full object-cover"
          sizes="40px"
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center space-x-2">
          <span className="font-semibold text-sm text-gray-900">
            {activity.user.name}
          </span>
          <span className="text-xs text-gray-400">•</span>
          <span className="text-xs text-gray-400">
            {formatTimeAgo(activity.timestamp)}
          </span>
          <span
            className={cn(
              "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider",
              colors[activity.type],
            )}
          >
            {activity.category}
          </span>
        </div>
        <p className="text-sm text-gray-600 mt-1 line-clamp-2">
          {activity.message}
        </p>
      </div>

      <div className="flex items-center space-x-3">
        <Icon className={cn("w-5 h-5", colors[activity.type].split(" ")[0])} />
        <button
          onClick={() => onDismiss(activity.id)}
          className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
          title="Dismiss"
        >
          <XCircle className="w-5 h-5 transition-transform group-hover:scale-110" />
        </button>
      </div>
    </div>
  );
}
