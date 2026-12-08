import { useNexus } from "../context/NexusContext";
import Header from "../components/Header";
import MetricCard from "../components/MetricCard";
import ProjectsSection from "../components/ProjectsSection";
import TasksSection from "../components/TasksSection";

import metrics from "../data/metrics";

function Overview() {
  const { tasks } = useNexus();

  const pendingTasks = tasks.filter((task) => !task.completed).length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  return (
    <>
      <Header />
      <div className="task-summary">
      <span>Pending tasks: {pendingTasks}</span>
      <span>Completed tasks: {completedTasks}</span>
      <span>Total tasks: {tasks.length}</span>
      </div>
      <div className="metrics-grid">
        {metrics.map((metric) => (
          <MetricCard
            key={metric.id}
            title={metric.title}
            value={metric.value}
            icon={metric.icon}
            change={metric.change}
            description={metric.description}
            subtitle={metric.subtitle}
          />
        ))}
      </div>

      <ProjectsSection />
      <TasksSection />
    </>
  );
}

export default Overview;