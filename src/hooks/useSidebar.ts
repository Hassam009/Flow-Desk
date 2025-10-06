// Clean hook - ready for Zustand implementation
export function useSidebar() {
  return {
    state: "expanded" as const,
    isOpen: true,
    isMobile: false,
    isMobileMenuOpen: false,
    toggleSidebar: () => {},
    setOpen: () => {},
    setMobileMenuOpen: () => {}
  };
}
