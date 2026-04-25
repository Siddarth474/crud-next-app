import { getUserById, getErrorMessage } from "@/lib/api";
import { UserDetail } from "@/components/UserDetail";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

interface PageProps {
  params: { id: string };
}

export default async function UserPage({ params }: PageProps) {
  try {
    const {id} = await params;
    const user = await getUserById(id);

    return <UserDetail user={user} />;
  } catch (err) {
    return (
      <main className="min-h-screen bg-zinc-900 text-zinc-100 px-6 py-16 max-w-2xl mx-auto">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>User not found</AlertTitle>
          <AlertDescription>{getErrorMessage(err)}</AlertDescription>
        </Alert>
      </main>
    );
  }
}