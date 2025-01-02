import Pending from "@/features/leave/component/pending";
import ViewRequest from "@/features/leave/component/view";

interface PageProps {
  params: { id: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

export default function PendingPage({ params, searchParams }: PageProps) {
  return (
    <div className="p-6 space-y-6">
      <div className="rounded-lg border shadow-sm">
        <h2 className="text-2xl font-semibold tracking-tight p-6 border-b">
          Request Details
        </h2>
        <ViewRequest />
      </div>

      <div className="rounded-lg border text-card-foreground shadow-sm">
        <Pending />
      </div>
    </div>
  );
}
