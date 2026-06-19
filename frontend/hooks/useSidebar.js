import { useState } from "react";

export default function useSidebar() {

  const [isOpen, setIsOpen] =
    useState(true);

  function toggleSidebar() {

    setIsOpen(!isOpen);

  }

  return {
    isOpen,
    toggleSidebar,
  };
}