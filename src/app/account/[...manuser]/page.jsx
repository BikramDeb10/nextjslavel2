import React from "react";

const page = async ({ params }) => {
  const { manuser } = await params;
  console.log(manuser);

  return <div>Bikram page - {manuser}</div>;
};

export default page;
