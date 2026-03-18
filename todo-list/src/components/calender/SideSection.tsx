import DailyProgress from "./DailyProgress";
import SideCalendar from "./SideCalendar";

const SideSection = () => {
  return (
    <div className="flex flex-col gap-6 bg-container p-3 w-full h-full rounded-2xl mb-0">
      <SideCalendar />
      <DailyProgress />
    </div>
  );
};

export default SideSection;
