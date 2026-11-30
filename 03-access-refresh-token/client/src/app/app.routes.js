import {createBrowserRouter} from "react-router"
import Profile1 from "../modules/auth/pages/Profile1";
import Register1 from "../modules/auth/pages/Register1";


const router = createBrowserRouter([
{
    path:"/register",
    element : <Register1 />

},
{
    path:"/profile",
    element :<Profile1 />
}
])
export default router;