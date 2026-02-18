import React from "react";
import { useParams } from "react-router-dom";

const PostDetails = () => {
  const { id } = useParams();
  return <div>Post ID: {id}</div>;
};

export default PostDetails;
