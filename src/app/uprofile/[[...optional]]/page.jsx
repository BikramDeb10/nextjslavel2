import React from "react";

const page = async ({ params }) => {
  const { optional } = await params;

  return <div>Bikram page - {optional}</div>;
};

export default page;

// http://localhost:3000/uprofile/loman/masan
