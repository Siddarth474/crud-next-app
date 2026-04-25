import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { User } from "@/types/user";

interface DeleteDialogProps {
  user: User;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  isDeleting: boolean;
}

export function DeleteDialog({ user, open, onOpenChange, onConfirm, isDeleting }: DeleteDialogProps) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md bg-zinc-900 border-zinc-800 text-zinc-50">
          <DialogHeader>
            <DialogTitle className="text-zinc-100">Delete user</DialogTitle>
            <DialogDescription className="text-zinc-400">

              <span className="font-medium text-zinc-100">
               Are you sure you want to delete user {user.name}?
              </span>
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className=" bg-zinc-400 text-black w-auto"
                >
                Cancel
              </Button>
              <Button
                type="button"
                
                onClick={onConfirm}
                disabled={isDeleting}
                className="bg-red-600 text-white"
                >
                {isDeleting ? "Deleting..." : "Delete"}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
}
