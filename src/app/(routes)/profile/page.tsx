import PageHeader from "@/components/ui/page-header";
import { auth } from "@clerk/nextjs/server";

export default async function ProfilePage() {
  await auth.protect();

  return (
    <div>
      <PageHeader title="Profile" />
    </div>
  );
}
