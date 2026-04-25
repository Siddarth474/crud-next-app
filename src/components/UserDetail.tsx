"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { deleteUser, getErrorMessage } from "@/lib/api";

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ArrowLeft,
  Pencil,
  User as UserIcon,
  Mail,
  Phone,
  Globe,
  Loader2,
  Trash2,
} from "lucide-react";
import { User } from "@/types/user";
import { DeleteDialog } from "./DeleteDialog";
import { handleFailure, handleSuccess } from "@/lib/notification";
import { useUpdate } from "@/hooks/useUpdate";
import { useDelete } from "@/hooks/useDelete";

interface UserDetailProps {
  user: User;
}

export const UserDetail = ({ user: initialUser }: UserDetailProps) => {
  const router = useRouter();
  const {
    isSubmitting, 
    setOpen, 
    setFormData, 
    handleOpenDialog, 
    handleSubmit, 
    open, 
    formData, 
    displayedUser
  } = useUpdate(initialUser);

  const { 
    deleteDialog,
    setDeleteDialog, 
    isDeleting, 
    handleDeleteUser 
  } = useDelete(displayedUser, () => router.push('/users'));

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50">
      <div className="max-w-2xl mx-auto px-6 py-12">
        <div className="mb-8">
          <Button
            asChild
            variant="ghost"
            size="lg"
            className="text-zinc-400 hover:bg-zinc-800 hover:text-zinc-50 -ml-2"
          >
            <Link href="/users">
              <ArrowLeft className="h-4 w-4 mr-1" />
              All Users
            </Link>
          </Button>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900 shadow-sm overflow-hidden">
          <div className="flex items-start justify-between px-6 py-5 border-b border-zinc-800">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-lg font-semibold tracking-tight text-zinc-100 leading-snug">
                  {displayedUser.name}
                </h1>
                <span className="text-xs font-mono text-zinc-400">
                  User #{displayedUser.id}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
              size="sm"
              variant="outline"
              onClick={handleOpenDialog}
              className="shrink-0 border-zinc-700 bg-zinc-800 text-zinc-100 hover:bg-zinc-700 hover:text-white"
            >
              <Pencil className="h-3.5 w-3.5 mr-1.5" />
              Update
            </Button>
            <Button
            onClick={() => setDeleteDialog(true)}
            variant="destructive"
            size="sm"
            >
              <Trash2 className="h-3.5 w-3.5 mr-1.5" />
              Delete
            </Button>
            </div>
          </div>

          <div className="divide-y divide-zinc-800">
            <InfoRow
              icon={<UserIcon className="h-4 w-4" />}
              label="Full name"
              value={displayedUser.name}
            />
            <InfoRow
              icon={<Mail className="h-4 w-4" />}
              label="Email"
              value={displayedUser.email.toLowerCase()}
            />
            {displayedUser.phone && (
              <InfoRow
                icon={<Phone className="h-4 w-4" />}
                label="Phone"
                value={displayedUser.phone}
              />
            )}
            {displayedUser.website && (
              <InfoRow
                icon={<Globe className="h-4 w-4" />}
                label="Website"
                value={displayedUser.website}
              />
            )}
          </div>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md bg-zinc-900 border-zinc-800 text-zinc-50">
          <DialogHeader>
            <DialogTitle className="text-zinc-100">Update user</DialogTitle>
            <DialogDescription className="text-zinc-400">
              Edit the name or email for{" "}
              <span className="font-medium text-zinc-100">
                {displayedUser.name}
              </span>
              . Changes update local state only.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">

            <div className="space-y-1.5">
              <Label htmlFor="name" className="text-zinc-300">
                Name
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="Full name"
                disabled={isSubmitting}
                className="bg-zinc-950 border-zinc-800 text-zinc-100 placeholder:text-zinc-500 focus-visible:ring-zinc-700"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-zinc-300">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, email: e.target.value }))
                }
                placeholder="email@example.com"
                disabled={isSubmitting}
                className="bg-zinc-950 border-zinc-800 text-zinc-100 placeholder:text-zinc-500 focus-visible:ring-zinc-700"
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="ghost"
              onClick={() => setOpen(false)}
              disabled={isSubmitting}
              className="bg-zinc-800 text-zinc-100"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-zinc-100 text-zinc-900 hover:bg-zinc-200"
            >
              {isSubmitting && (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              )}
              {isSubmitting ? "Saving…" : "Save changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <DeleteDialog 
        open={deleteDialog}
        onOpenChange={setDeleteDialog}
        user={displayedUser}
        onConfirm={handleDeleteUser}
        isDeleting={isDeleting}
      />
    </main>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 px-6 py-4">
      <span className="text-zinc-400 shrink-0">{icon}</span>
      <span className="text-sm text-zinc-400 w-24 shrink-0">{label}</span>
      <span className="text-sm text-zinc-100">{value}</span>
    </div>
  );
}
