"use client"

import React, { useState } from "react"
import { Box, Typography, List, ListItem } from "@mui/material"
import { styled } from "@mui/material/styles"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { colors } from "../../styles/theme"

const MenuBar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const menuItems = [
    { label: "Home", href: "/" },
    { label: "History", href: "/history" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Contact", href: "/contact" },
  ]

  return (
    <MenuBarContainer>
      <BurgerButton onClick={() => setIsOpen(!isOpen)}>
        <span />
        <span />
        <span />
      </BurgerButton>

      <MenuContent open={isOpen}>
        <MenuTitle>Menu</MenuTitle>
        <MenuList>
          {menuItems.map((item) => (
            <MenuListItem key={item.href}>
              <Link href={item.href} passHref>
                <MenuLink className={pathname === item.href ? "active" : ""}>
                  <Typography
                    variant="body1"
                    sx={{
                      fontSize: "14px",
                      fontWeight: 400,
                      color: colors.primaryText,
                      transition: "0.3s ease-in-out",
                    }}
                  >
                    {item.label}
                  </Typography>
                </MenuLink>
              </Link>
            </MenuListItem>
          ))}
        </MenuList>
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

const BurgerButton = styled(Box)({
  width: 80,
  height: 80,
  backgroundColor: colors.sidebarBackground,
  display: "flex",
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
})

const MenuContent = styled(Box)<{ open: boolean }>(({ open }) => ({
  position: "fixed",
  top: 0,
  right: open ? 0 : "-100%",
  width: "100%",
  maxWidth: 400,
  height: "100vh",
  backgroundColor: colors.sidebarBackground,
  transition: "0.4s ease-in-out",
  padding: "100px 50px 50px",
  boxShadow: "0 3px 8px 0 rgba(15, 15, 20, 0.2)",
}))

const MenuTitle = styled(Typography)({
  fontSize: "11px",
  color: colors.secondaryText,
  textTransform: "uppercase",
  letterSpacing: "1.5px",
  fontWeight: 600,
  marginBottom: 30,
})

const MenuList = styled(List)({
  padding: 0,
})

const MenuListItem = styled(ListItem)({
  padding: "15px 0",
  borderBottom: `1px solid ${colors.mutedText}`,
  "&:last-child": {
    borderBottom: "none",
  },
  "& .MuiTypography-root": {
    color: colors.primaryText,
  },
})

const MenuLink = styled(Box)({
  display: "block",
  width: "100%",
  "& a": {
    color: colors.secondaryText,
    textDecoration: "none",
    transition: "0.3s ease-in-out",
    "&:hover": {
      color: colors.primaryText,
    },
    "&.active": {
      color: colors.primary,
    },
  },
})
