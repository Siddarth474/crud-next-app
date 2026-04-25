import { getErrorMessage, updateUser } from "@/lib/api";
import { handleFailure, handleSuccess } from "@/lib/notification";
import { UpdateUserPayload, User } from "@/types/user";
import { useState } from "react";

export const useUpdate = (initialUser: User) => {
    const [displayedUser, setDisplayedUser] = useState<User>(initialUser);
    const [formData, setFormData] = useState<UpdateUserPayload>({
        name: "",
        email: "",
      });
    const [open, setOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleOpenDialog = () => {
        setFormData({ name: displayedUser.name, email: displayedUser.email });
        setOpen(true);
    }

    const handleSubmit = async () => {
        if (!formData.name.trim() || !formData.email.trim()) {
          handleFailure("Name and email are required.");
          return;
        }
    
        setIsSubmitting(true);
    
        try {
          await updateUser(displayedUser.id, formData);
          setDisplayedUser((prev) => ({
            ...prev,
            name: formData.name.trim(),
            email: formData.email.trim(),
          }));
    
          setOpen(false);
    
          handleSuccess("User updated successfully. (Local state only)");
        } catch (err) {
          handleFailure(getErrorMessage(err));
        } finally {
          setIsSubmitting(false);
        }
      }
    return {
        handleSubmit,
        formData,
        setFormData,
        open,
        setOpen,
        isSubmitting,
        handleOpenDialog,
        displayedUser,
        setDisplayedUser
    }
}