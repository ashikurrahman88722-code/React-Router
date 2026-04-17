import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Homepage from "../pages/homepage/Homepage";
import ErrorPage from "../pages/error/ErrorPage";
import TimeLine from "../pages/timeline/TimeLine";
import Stats from "../pages/stats/Stats";
import FriendDetails from "../pages/friendDetails/FriendDetails";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Homepage />,
         loader: () => fetch("/Friends.json"),
      },
      {
        path: "/timeline",
        element: <TimeLine />
      },
      {
        path: "/stats",
        element: <Stats />
      },
      {
       path: "/friendDetails/:friendId",
       element: <FriendDetails />,
       loader: ()=> fetch("/Friends.json"),
      },
    ],
    errorElement: <ErrorPage />
  },
]);