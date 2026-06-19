"use client";

import useAppuser from "@/hooks/useAppuser";

import AppuserHeader from "@/components/appuser/AppuserHeader";
import AppuserCard from "@/components/appuser/AppuserCard";
import AppUserModal from "@/components/appuser/AppUserModal";
import AppUserDetailModal from "@/components/appuser/AppUserDetailModal";

export default function AppuserPage() {

  const appuser =
    useAppuser();

  return (

    <div className="space-y-6">

      <AppuserHeader
        onAdd={
          appuser.handleAddUser
        }
      />

      <AppUserDetailModal
        isOpen={
          appuser.openDetail
        }
        onClose={() =>
          appuser.setOpenDetail(false)
        }
        user={
          appuser.selectedUser
        }
      />

      <AppUserModal
        isOpen={
          appuser.openModal
        }
        editData={
          appuser.selectedUser
        }
        onClose={() =>
          appuser.setOpenModal(false)
        }
        onSave={
          appuser.handleSave
        }
      />

      <AppuserCard
        {...appuser}
      />

    </div>

  );

}