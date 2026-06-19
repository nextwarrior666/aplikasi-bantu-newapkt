"use client";

import RoleGuard from "@/components/RoleGuard";

import useUserLogin from "@/hooks/useUserLogin";

import UserLoginHeader from "@/components/userlogin/UserLoginHeader";
import UserLoginCard from "@/components/userlogin/UserLoginCard";
import UserLoginModal from "@/components/userlogin/UserLoginModal";
import UserLoginResetPasswordModal from "@/components/userlogin/UserLoginResetPasswordModal";

export default function UserLoginPage() {

  const userlogin =
    useUserLogin();

  return (

    <RoleGuard
      allowedRoles={["admin"]}
    >

      <div className="space-y-6">

        <UserLoginHeader
          onAdd={
            userlogin.handleAddUser
          }
        />

        <UserLoginModal
          isOpen={
            userlogin.openModal
          }
          editData={
            userlogin.selectedUser
          }
          onClose={() =>
            userlogin.setOpenModal(false)
          }
          onSave={
            userlogin.handleSave
          }
        />

        <UserLoginResetPasswordModal
          isOpen={
            userlogin.openResetModal
          }
          user={
            userlogin.selectedUser
          }
          onClose={() =>
            userlogin.setOpenResetModal(false)
          }
          onSave={
            userlogin.handleSubmitResetPassword
          }
        />

        <UserLoginCard
          {...userlogin}
        />

      </div>

    </RoleGuard>

  );

}