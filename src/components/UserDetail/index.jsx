import React, { useEffect, useState } from "react";
import { Button, Divider, Typography } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    setUser(null);
    setError(false);
    fetchModel(`/user/${userId}`)
      .then((data) => {
        if (active) setUser(data);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => { active = false; };
  }, [userId]);

  if (error) return <Typography>User not found or could not be loaded.</Typography>;
  if (!user) return <Typography>Loading user...</Typography>;

  return (
    <div className="user-detail">
      <Typography variant="h5" gutterBottom>
        {user.first_name} {user.last_name}
      </Typography>
      <Divider className="user-detail-divider" />
      <Typography paragraph>
        <strong>Location:</strong> {user.location}
      </Typography>
      <Typography paragraph>
        <strong>Occupation:</strong> {user.occupation}
      </Typography>
      <Typography paragraph>
        <strong>Description:</strong> {user.description.replace(/<[^>]*>/g, "")}
      </Typography>
      <Button variant="contained" component={Link} to={`/photos/${user._id}`}>
        View Photos
      </Button>
    </div>
  );
}

export default UserDetail;
