interface ChecklistItem {
  completed: boolean;
  label: string;
}

interface Assignment {
  title: string;
  status: string;
  dueDate: string;
  checklist?: ChecklistItem[];
}

const AssignmentProgressCard = ({ assignment }: { assignment: Assignment }) => {
  // Calculated based on user interactions
  const calculateAssignmentProgress = () => {
    // If the assignment has explicit completion steps
    if (assignment.checklist && assignment.checklist.length > 0) {
      const totalSteps = assignment.checklist.length;
      const completedSteps = assignment.checklist.filter(
        (step) => step.completed
      ).length;
      return Math.round((completedSteps / totalSteps) * 100);
    }

    // If no explicit steps, use status-based approach
    switch (assignment.status) {
      case "not_started":
        return 0;
      case "in_progress":
        return 50;
      case "review":
        return 90;
      case "submitted":
      case "graded":
        return 100;
      default:
        return 0;
    }
  };

  const progressPercent = calculateAssignmentProgress();

  return (
    <div className="border rounded-lg p-3 hover:shadow-sm transition-shadow">
      <h4 className="font-medium text-gray-700">{assignment.title}</h4>
      <div className="flex justify-between text-xs text-gray-500 mt-2 mb-1">
        <span>{assignment.status.replace("_", " ")}</span>
        <span>{progressPercent}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-indigo-500 h-2 rounded-full transition-all duration-500"
          style={{ width: `${progressPercent}%` }}
        ></div>
      </div>
      <div className="mt-2 text-xs text-gray-500">
        Due: {new Date(assignment.dueDate).toLocaleDateString()}
      </div>
    </div>
  );
};

export default AssignmentProgressCard;
