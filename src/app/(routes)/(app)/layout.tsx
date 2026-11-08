import Nav from "@/components/nav";
import MaxWidthWrapper from "@/components/max-width-wrapper";

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div>
      <Nav />
      <MaxWidthWrapper className="min-h-[calc(100vh-60px)] border-x border-x-gray-200">
        {children}
      </MaxWidthWrapper>
    </div>
  );
}
