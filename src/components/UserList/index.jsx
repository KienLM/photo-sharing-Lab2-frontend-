import React, { useEffect, useState } from "react";
import {
  Chip,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function UserList() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    let active = true;
    fetchModel("/user/summary")
      .then((data) => {
        if (active) setUsers(data);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => { active = false; };
  }, []);

  return (
    <div>
      <Typography variant="h6" gutterBottom>
        Users
      </Typography>
      {error && <Typography>Could not load users.</Typography>}
      <List component="nav" aria-label="User list">
        {users.map((user) => (
          <React.Fragment key={user._id}>
            <ListItem disablePadding className="user-list-row">
              <ListItemButton
                component={Link}
                to={`/users/${user._id}`}
                selected={pathname.split("/")[2] === user._id}
              >
                <ListItemText primary={`${user.first_name} ${user.last_name}`} />
              </ListItemButton>
              <Chip
                label={user.photoCount}
                color="success"
                size="small"
                className="user-count"
                title={`${user.photoCount} photos`}
              />
              <Chip
                label={user.commentCount}
                color="error"
                size="small"
                clickable
                component={Link}
                to={`/comments/${user._id}`}
                className="user-count"
                aria-label={`${user.commentCount} comments by ${user.first_name} ${user.last_name}`}
              />
            </ListItem>
            <Divider />
          </React.Fragment>
        ))}
      </List>
    </div>
  );
}

export default UserList;
