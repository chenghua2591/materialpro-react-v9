import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import { Chip } from "@mui/material";
import { NavLink } from "react-router";
import { useLocation } from "react-router";
import { useEffect, useState } from "react";

export const NavLinks = [
  {
    title: "About Materialpro",
    href: "/frontend-pages/about",
  },
  {
    title: "Blog",
    href: "/frontend-pages/blog",
  },
  {
    title: "Portfolio",
    new: true,
    href: "/frontend-pages/portfolio",
  },

  {
    title: "Dashboard",
    href: "/",
  },
  {
    title: "Pricing",
    href: "/frontend-pages/pricing",
  },
  {
    title: "Contact",
    href: "/frontend-pages/contact",
  },
];

const Navigations = () => {

  const location = useLocation();
  const pathname = location.pathname;

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const StyledButton = styled(Button)(({ theme }) => ({
    a: {
      color: theme.palette.text.secondary,
      fontWeight: 500,
      fontSize: "15px",
    },

    "&.active": {
      backgroundColor: "rgba(93, 135, 255, 0.15)",
      a: {
        color: theme.palette.primary.main,
      },
    },
  }));

  return (
    <>
      {NavLinks.map((navlink, i) => (
        <StyledButton
          color="inherit"
          className={pathname === navlink.href ? "active" : "not-active"}
          variant="text"
          key={i}
        >
          <NavLink to={navlink.href}>
            {navlink.title}{" "}
            {navlink.new ? (
              <Chip
                label="New"
                size="small"
                sx={{
                  ml: "6px",
                  borderRadius: "8px",
                  color: "primary.main",
                  backgroundColor: "rgba(93, 135, 255, 0.15)",
                }}
              />
            ) : null}
          </NavLink>
        </StyledButton>
      ))}
    </>
  );
};

export default Navigations;
