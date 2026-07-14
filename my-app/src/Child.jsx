import React from "react";

const Child = React.memo(({ name }) => {
  console.log("Child Component Render");

  return (
    <>
      <h2>This is a Child Component</h2>
      <p>Name : {name}</p>
    </>
  );
});

export default Child;