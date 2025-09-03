import React, { useContext, useEffect } from "react";
import { useTheme } from "@mui/material/styles";
import { useLocation } from 'react-router';
import { Icon } from "@iconify/react";
// mui imports
import {
  ListItemIcon,
  styled,
  ListItemText,
  Box,
  ListItemButton,
} from "@mui/material";
import { CustomizerContext } from "src/context/CustomizerContext";

// custom imports
import NavItem from "../NavItem";

// plugins
import { IconChevronDown } from "@tabler/icons-react";

type NavGroupProps = {
  [x: string]: any;
  navlabel?: boolean;
  subheader?: string;
  title?: string;
  icon?: any;
  href?: any;
};

interface NavCollapseProps {
  menu: NavGroupProps;
  level: number;
  pathWithoutLastPart: any;
  pathDirect: any;
  hideMenu: any;
  onClick: any;
}

// FC Component For Dropdown Menu
const NavCollapse = ({
  menu,
  level,
  pathWithoutLastPart,
  pathDirect,
  hideMenu,
}: NavCollapseProps) => {
  //const Icon = menu.icon;
  const theme = useTheme();
  const { pathname } = useLocation();
  const [open, setOpen] = React.useState(false);

  const { isBorderRadius } = useContext(CustomizerContext);


  const menuIcon =
    level > 1 ? (
      <Icon icon={menu.icon} height={14} />
    ) : (
      <Icon icon={menu.icon} height={20} />
    );


  useEffect(() => {
    const isMenuOpen = menu.children.some((item: any) => item.href === pathname);
    if (isMenuOpen !== open) {
      setOpen(isMenuOpen);
    }
  }, [pathname, menu.children, open]);

  const ListItemStyled = styled(ListItemButton)(() => ({
    width: "auto",
    padding: "7px 20px",
    position: "relative",
    flexGrow: "unset",
    gap: "10px",
    borderRadius: `${isBorderRadius * 3}px`,
    whiteSpace: "nowrap",
    color:
      open || pathname.includes(menu.href) || level < 1
        ? "white"
        : theme.palette.text.primary,
    backgroundColor:
      open || pathname.includes(menu.href) ? theme.palette.secondary.main : "",

    "&:hover": {
      backgroundColor:
        open || pathname.includes(menu.href)
          ? theme.palette.secondary.main
          : theme.palette.secondary.light,
    },
    "&:hover > .SubNav": { display: "block" },
  }));

  const ListSubMenu = styled((props: any) => <Box {...props} />)(() => ({
    display: "none",
    position: "absolute",
    top: level > 1 ? `0px` : "35px",
    left: level > 1 ? `${level + 228}px` : "0px",
    padding: "10px",
    width: "250px",
    color: theme.palette.text.primary,
    boxShadow: theme.shadows[8],
    backgroundColor: theme.palette.background.paper,
  }));

  const listItemProps: {
    component: string;
  } = {
    component: "li",
  };

  // If Menu has Children
  const submenus = menu.children?.map((item: any, i: any) => {
    if (item.children) {
      return (
        <NavCollapse
          key={i}
          menu={item}
          level={level + 1}
          pathWithoutLastPart={pathWithoutLastPart}
          pathDirect={pathDirect}
          hideMenu={hideMenu}
          onClick={undefined}
        />
      );
    } else {
      return (
        <NavItem
          key={i}
          item={item}
          level={level + 1}
          pathDirect={pathDirect}
          hideMenu={hideMenu}
          onClick={function (): void {
            throw new Error("Function not implemented.");
          }}
        />
      );
    }
  });

  return (
    <React.Fragment key={menu.id}>
      <ListItemStyled
        {...listItemProps}
        selected={pathWithoutLastPart === menu.href}
        className={open ? "selected" : ""}
      >
        <ListItemIcon
          sx={{
            minWidth: "auto",
            p: "3px 0",
            color: "inherit",
          }}
        >
          {menuIcon}
        </ListItemIcon>
        <ListItemText color="inherit" sx={{ mr: "auto" }}>
          {menu.title}
        </ListItemText>
        <IconChevronDown size="1rem" />
        <ListSubMenu component={"ul"} className="SubNav">
          {submenus}
        </ListSubMenu>
      </ListItemStyled>
    </React.Fragment>
  );
};

export default NavCollapse;


