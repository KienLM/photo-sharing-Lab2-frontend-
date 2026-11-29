import React, { useEffect, useState } from "react";
import { Card, CardContent, CardMedia, Typography } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function UserComments() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [comments, setComments] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    setUser(null);
    setComments([]);
    setError(false);
    Promise.all([
      fetchModel(`/user/${userId}`),
      fetchModel(`/commentsOfUser/${userId}`),
    ])
      .then(([userData, commentData]) => {
        if (active) {
          setUser(userData);
          setComments(commentData);
        }
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => { active = false; };
  }, [userId]);

  if (error) return <Typography>Comments could not be loaded.</Typography>;
  if (!user) return <Typography>Loading comments...</Typography>;

  return (
    <div>
      <Typography variant="h5" gutterBottom>
        Comments by {user.first_name} {user.last_name}
      </Typography>
      {comments.length === 0 && <Typography>This user has no comments.</Typography>}
      {comments.map((comment) => (
        <Card
          key={comment._id}
          component={Link}
          to={`/photos/${comment.photo.user_id}/${comment.photo._id}`}
          className="user-comment-card"
          variant="outlined"
        >
          <CardMedia
            component="img"
            image={`/images/${comment.photo.file_name}`}
            alt="Photo for this comment"
            className="user-comment-thumbnail"
          />
          <CardContent>
            <Typography>{comment.comment}</Typography>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default UserComments;
