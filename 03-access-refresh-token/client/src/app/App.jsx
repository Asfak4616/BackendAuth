import { useState } from "react";
import routes from "./app.routes"
import { RouterProvider } from "react-router";

import "./app.css"


function App(){



  return (
    <RouterProvider router={routes} />
  )
}
export default App;