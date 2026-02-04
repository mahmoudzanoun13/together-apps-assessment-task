import { getMetrics } from "@/lib/data";
import { Cpu, HardDrive, Clock, Activity as ActivityIcon } from "lucide-react";

export default async function MetricsBar() {
  const metrics = await getMetrics();

  const items = [
    {
      label: "CPU Usage",
      value: `${metrics.cpuUsage}%`,
      icon: Cpu,
      color: "text-blue-500",
    },
    {
      label: "Memory",
      value: `${metrics.memoryUsage}%`,
      icon: HardDrive,
      color: "text-purple-500",
    },
    {
      label: "Uptime",
      value: metrics.uptime,
      icon: Clock,
      color: "text-green-500",
    },
    {
      label: "Requests",
      value: `${metrics.requestsPerSecond}/s`,
      icon: ActivityIcon,
      color: "text-orange-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {items.map((item) => (
        <div
          key={item.label}
          className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center space-x-4"
        >
          <div className={`${item.color} bg-opacity-10 p-2 rounded-lg`}>
            <item.icon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">{item.label}</p>
            <p className="text-xl font-bold text-gray-900">{item.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
