import React from "react";
import "./css/header.css";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import LogoSection from "./LogoSection";
import MobileMenuButton from "./MobileMenuButton";
import SearchBar from "./SearchBar";
import FeatureMenu from "./FeaturesMenu"

import HeaderTools from "./HeaderTools";
import ProfileMenu from "./ProfileMenu";
import Auth from "../auth/Auth";


export default function Header() {
  return (
    <AppBar className="header-appbar" color="primary" elevation={4}>
      <Toolbar className="header-toolbar">
        <LogoSection />
   
       
        <FeatureMenu />
         <HeaderTools />
        <SearchBar />
         <MobileMenuButton />
         <Auth />
        <ProfileMenu />
       
      </Toolbar>
    </AppBar>
  );
}
