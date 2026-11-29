import React, { useEffect, useState } from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import { useLocation } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function TopBar() {
  const { pathname } = useLocation();
  const userId = pathname.split("/")[2];
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!userId) {
      setUser(null);
      return;
    }
    let active = true;
    setUser(null);
    fetchModel(`/user/${userId}`)
      .then((data) => {
        if (active) setUser(data);
      })
      .catch(() => {
        if (active) setUser(null);
      });
    return () => { active = false; };
  }, [userId]);

  let pageTitle = "Users";
  if (user) {
    const fullName = `${user.first_name} ${user.last_name}`;
    if (pathname.startsWith("/photos/")) pageTitle = `Photos of ${fullName}`;
    else if (pathname.startsWith("/comments/")) pageTitle = `Comments by ${fullName}`;
    else pageTitle = fullName;
  }

  return (
    <AppBar position="fixed" className="topbar-appBar">
      <Toolbar className="topbar-toolbar">
        <Typography variant="h6">Lê Mạnh Kiên</Typography>
        <Typography variant="subtitle1" className="topbar-title">
          {pageTitle}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
