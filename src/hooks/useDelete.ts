import { deleteUser, getErrorMessage } from "@/lib/api";
import { handleFailure, handleSuccess } from "@/lib/notification";
import { User } from "@/types/user";
import { useState } from "react";

export const useDelete = (user: User, onSuccess?: () => void) => {
    const [deleteDialog, setDeleteDialog] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDeleteUser = async () => {
        setIsDeleting(true);
        try {
            await deleteUser(user.id);
            handleSuccess("User deleted successfully.");
            setDeleteDialog(false);
            if (onSuccess) {
                onSuccess();
            }
        } catch (err) {
            handleFailure(getErrorMessage(err));
        } finally {
            setIsDeleting(false);
        }
    }

    return {
        isDeleting,
        handleDeleteUser,
        deleteDialog,
        setDeleteDialog
    }
}