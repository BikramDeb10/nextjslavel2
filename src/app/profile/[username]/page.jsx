import React from "react";

const page = async ({ params }) => {
  const { username } = await params;

  return <div>Bikram page - {username}</div>;
};

export default page;
