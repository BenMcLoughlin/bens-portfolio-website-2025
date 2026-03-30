"use client"

import React, { useState } from "react"
import { Box } from "@mui/material"
import { styled } from "@mui/material/styles"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { colors } from "../../styles/theme"

const MenuBar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeLanguage, setActiveLanguage] = useState<"en" | "fr">("en")
  const pathname = usePathname()

  const menuItems = [
    { label: "HOME", href: "/" },
    { label: "PORTFOLIO", href: "/portfolio", hasSubmenu: true },
    { label: "HISTORY", href: "/history" },
    { label: "CONTACT", href: "/contact" },
    { label: "BLOG", href: "/blog", hasSubmenu: true },
    { label: "ONEPAGE", href: "/onepage" },
  ]

  const getPageTitle = () => {
    const currentItem = menuItems.find((item) => item.href === pathname)
    return currentItem?.label || "HOME"
  }

  // Close menu when clicking outside or on menu item
  const handleMenuItemClick = () => {
    setIsOpen(false)
  }

  return (
    <MenuBarContainer>
      <BurgerButton onClick={() => setIsOpen(!isOpen)} isOpen={isOpen}>
        {!isOpen && (
          <>
            <span />
            <span />
            <span />
          </>
        )}
      </BurgerButton>

      {/* Current Page Title */}
      <CurrentPageTitle isOpen={isOpen}>{getPageTitle()}</CurrentPageTitle>

      {/* Full Screen Overlay */}
      {isOpen && <MenuOverlay onClick={() => setIsOpen(false)} />}

      <MenuContent open={isOpen} isActive={isOpen}>
        <MenuFrame>
          <MenuHeader>
            <CloseButton onClick={() => setIsOpen(false)}>×</CloseButton>
          </MenuHeader>

          <MenuNavigation>
            <MainMenu>
              {menuItems.map((item, index) => (
                <MenuItem key={item.href} index={index} isActive={isOpen} hasSubmenu={item.hasSubmenu}>
                  <Link href={item.href} onClick={handleMenuItemClick}>
                    <MenuItemLink isCurrent={pathname === item.href}>{item.label}</MenuItemLink>
                  </Link>
                </MenuItem>
              ))}
            </MainMenu>
          </MenuNavigation>

          <LanguageChange>
            <LanguageItem isActive={activeLanguage === "fr"}>
              <LanguageLink isActive={activeLanguage === "fr"} onClick={() => setActiveLanguage("fr")}>
                FR
              </LanguageLink>
            </LanguageItem>
            <LanguageItem isActive={activeLanguage === "en"}>
              <LanguageLink isActive={activeLanguage === "en"} onClick={() => setActiveLanguage("en")}>
                EN
              </LanguageLink>
            </LanguageItem>
          </LanguageChange>
        </MenuFrame>
      </MenuContent>
    </MenuBarContainer>
  )
}

export default MenuBar

// ---------------------------STYLED COMPONENTS-------------------------------------------//

const MenuBarContainer = styled(Box)({
  position: "fixed",
  top: 0,
  right: 0,
  zIndex: 9999,
})

const BurgerButton = styled(Box)<{ isOpen: boolean }>(({ isOpen }) => ({
  width: 80,
  height: 80,
  backgroundColor: colors.sidebarBackground,
  display: isOpen ? "none" : "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  transition: "0.4s ease-in-out",
  "& span": {
    width: 20,
    height: 2,
    background: colors.secondaryText,
    margin: "4px auto",
    transition: "0.4s ease-in-out",
  },
  "&:hover span": {
    background: colors.primaryText,
  },
}))

const CurrentPageTitle = styled(Box)<{ isOpen: boolean }>(({ theme, isOpen }) => ({
  position: "fixed",
  top: 200,
  right: -62,
  width: 200,
  transform: "rotate(90deg)",
  color: colors.primaryText,
  textTransform: "uppercase",
  fontSize: theme.typography.body2.fontSize,
  letterSpacing: "1px",
  fontWeight: theme.typography.h5.fontWeight,
  fontFamily: theme.typography.fontFamily,
  transition: "0.4s ease-in-out",
  opacity: isOpen ? 0 : 1,
  zIndex: 9998,
}))

const MenuOverlay = styled(Box)({
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  zIndex: 9997,
})

const MenuContent = styled(Box)<{ open: boolean; isActive: boolean }>(({ open, isActive }) => ({
  position: "fixed",
  top: 0,
  right: open ? 0 : "-100%",
  width: "100%",
  maxWidth: 250,
  height: "100vh",
  backgroundColor: colors.sidebarBackground,
  transition: "0.4s ease-in-out",
  zIndex: 9998,
  boxShadow: "0 3px 8px 0 rgba(15, 15, 20, 0.2)",
}))

const MenuFrame = styled(Box)({
  height: "100%",
  display: "flex",
  flexDirection: "column",
  position: "relative",
})

const MenuHeader = styled(Box)({
  background: "linear-gradient(159deg, rgba(37,37,50,0.98) 0%, rgba(35,35,45,0.98) 100%)",
  boxShadow: "0 1px 4px 0 rgba(15,15,20,0.1)",
  height: 80,
  position: "relative",
})

const CloseButton = styled(Box)({
  position: "absolute",
  top: 30,
  left: 30,
  width: 40,
  height: 40,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  fontSize: "24px",
  color: colors.primaryText,
  transition: "0.3s ease-in-out",
  "&:hover": {
    color: colors.primary,
    transform: "scale(1.1)",
  },
})

const MenuNavigation = styled(Box)({
  flex: 1,
  display: "flex",
  alignItems: "space-between",
  paddingTop: 20,
  paddingLeft: 50,
  paddingRight: 50,
})

const MainMenu = styled(Box)({
  width: "100%",
  padding: 0,
  margin: "0 0 60px",
})

const MenuItem = styled(Box)<{ index: number; isActive: boolean; hasSubmenu?: boolean }>(({ index, isActive, hasSubmenu }) => ({
  width: "100%",
  listStyleType: "none",
  opacity: isActive ? 1 : 0,
  transform: isActive ? "translateX(0)" : "translateX(60px)",
  transition: "0.6s ease-in-out",
  transitionDelay: `${0.05 + index * 0.05}s`,
  position: "relative",

  ...(hasSubmenu && {
    "&::after": {
      content: '"›"',
      position: "absolute",
      fontSize: "9px",
      top: 6,
      right: 30,
      color: colors.secondaryText,
      transition: "0.4s ease-in-out",
      transform: "translateX(5px)",
    },
  }),
}))

const MenuItemLink = styled(Box)<{ isCurrent: boolean }>(({ theme, isCurrent }) => ({
  padding: "7px 30px",
  display: "inline-block",
  width: "100%",
  textTransform: "uppercase",
  fontSize: theme.typography.h4.fontSize,
  letterSpacing: "1px",
  fontWeight: theme.typography.h5.fontWeight,
  fontFamily: theme.typography.fontFamily,
  color: colors.secondaryText,
  transition: "0.3s ease-in-out",
  textDecoration: "none",
  cursor: "pointer",

  "&:hover": {
    color: colors.primaryText,
    textShadow: `0 0 10px ${colors.primary}`,
  },
  ...(isCurrent && {
    color: `${colors.primaryText} !important`,
    textShadow: `0 0 10px ${colors.primary}`,
  }),
}))

const LanguageChange = styled(Box)({
  position: "absolute",
  bottom: 0,
  left: 0,
  width: "100%",
  background: "linear-gradient(159deg, rgba(37,37,50,0.98) 0%, rgba(35,35,45,0.98) 100%)",
  boxShadow: "0 1px 4px 0 rgba(15,15,20,0.1)",
  padding: "30px 26px",
  margin: 0,
  display: "flex",
  flexDirection: "column",
  gap: 10,
})

const LanguageItem = styled(Box)<{ isActive: boolean }>(({ theme, isActive }) => ({
  listStyleType: "none",
  boxShadow: `inset 0 3px 8px 0 rgba(15, 15, 20, 0.2)`,
  backgroundColor: isActive ? colors.primary : colors.contentBackground,
  fontSize: theme.typography.body2.fontSize,
  borderRadius: "50%",
  height: 25,
  width: 25,

  ...(isActive && {
    boxShadow: "0 3px 8px 0 rgba(15, 15, 20, 0.2)",
  }),
}))

const LanguageLink = styled(Box)<{ isActive?: boolean }>(({ theme, isActive }) => ({
  textTransform: "uppercase",
  height: "100%",
  width: "100%",
  fontWeight: theme.typography.h5.fontWeight,
  fontFamily: theme.typography.fontFamily,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  lineHeight: "25px",
  transition: "0.4s ease-in-out",
  cursor: "pointer",
  color: isActive ? colors.contentBackground : colors.primaryText,
}))
