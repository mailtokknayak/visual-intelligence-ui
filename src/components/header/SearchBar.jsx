import React from "react";
import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";
import { styled, alpha } from "@mui/material/styles";

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": { backgroundColor: alpha(theme.palette.common.white, 0.25) },
  marginRight: theme.spacing(2),
  width: "240px",
}));

const IconWrapper = styled("div")(({ theme }) => ({
  position: "absolute",
  height: "100%",
  display: "flex",
  alignItems: "center",
  paddingLeft: theme.spacing(2),
  pointerEvents: "none",
}));

const StyledInput = styled(InputBase)(({ theme }) => ({
  width: "100%",
  color: "inherit",
  paddingLeft: `calc(1em + ${theme.spacing(4)})`,
}));

export default function SearchBar() {
  return (
    <Search>
      <IconWrapper>
        <SearchIcon />
      </IconWrapper>
      <StyledInput placeholder="Search…" />
    </Search>
  );
}
