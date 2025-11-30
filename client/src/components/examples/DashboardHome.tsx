import { DashboardHome } from "../dashboard/DashboardHome";

export default function DashboardHomeExample() {
  return (
    <div className="p-6">
      <DashboardHome
        isPremium={false}
        onNavigate={(page) => console.log("Navigate to:", page)}
      />
    </div>
  );
}
