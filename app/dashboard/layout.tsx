import SideNav from "@/app/ui/dashboard/sidenav";

type children = {
  children: React.ReactNode;
};

export default function Layout({ children }: children) {
  return (
    <div className="flex flex-col h-screen md:flex-row">
      <div className="w-full flex-none md:w-64">
        <SideNav />
      </div>
      <div className="grow p-6 md:p-12">{children}</div>
    </div>
  );
}
