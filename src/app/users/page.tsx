import Link from "next/link";
import { getAllUsers, getErrorMessage } from "@/lib/api";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Users, AlertCircle, ArrowRight } from "lucide-react";
import { User } from "@/types/user";

async function UsersPage() {
  let users: User[] = [];
  let errorMessage: string | null = null;

  try {
    users = await getAllUsers();
  } catch (err) {
    errorMessage = getErrorMessage(err);
  }
  
  if (errorMessage) {
    return (
      <main className="min-h-screen bg-zinc-950 text-zinc-50 px-6 py-16 max-w-3xl mx-auto">
        <Alert className="border-red-900 bg-red-950/50 text-red-400">
          <AlertCircle className="h-4 w-4 text-red-500" />
          <AlertTitle>Failed to load users</AlertTitle>
          <AlertDescription>{errorMessage}</AlertDescription>
        </Alert>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50">
      <div className="max-w-4xl mx-auto px-6 py-14">
        <div className="flex items-start justify-between mb-10">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800">
              <Users className="h-5 w-5 text-zinc-400" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">
                Users
              </h1>
              <p className="text-sm text-zinc-400 mt-0.5">
                {users.length} total users
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900 shadow-md overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/40">
                <TableHead className="w-12 text-sm font-medium text-zinc-400 pl-6">
                  ID
                </TableHead>
                <TableHead className="text-sm font-medium text-zinc-400">
                  Name
                </TableHead>
                <TableHead className="text-sm font-medium text-zinc-400">
                  Email
                </TableHead>
                <TableHead className="w-24 text-sm font-medium text-zinc-400 pr-6 text-right">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {users.map((user) => (
                <TableRow
                  key={user.id}
                  className="group border-zinc-800 hover:bg-zinc-800/50 transition-colors"
                >
                  {/* ID */}
                  <TableCell className="pl-6">
                    <span className="text-xs font-mono text-zinc-400">
                      #{user.id}
                    </span>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-3">

                      <span className="font-medium text-sm text-zinc-100">
                        {user.name}
                      </span>
                    </div>
                  </TableCell>

                  <TableCell>
                    <span className="text-sm text-zinc-400">
                      {user.email.toLowerCase()}
                    </span>
                  </TableCell>

                  <TableCell className="pr-6 text-right">
                    <Button
                      asChild
                      variant="ghost"
                      size="sm"
                      className="h-8 px-3 text-xs opacity-0 group-hover:opacity-100
                       transition-opacity text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
                    >
                      <Link href={`/users/${user.id}`}>
                        View
                        <ArrowRight className="ml-1 h-3 w-3" />
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          {users.length === 0 && (
            <div className="py-20 text-center">
              <Users className="h-8 w-8 text-zinc-600 mx-auto mb-3" />
              <p className="text-sm text-zinc-400">No users found.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default UsersPage;
