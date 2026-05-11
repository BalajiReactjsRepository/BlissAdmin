import { Navigate, Route, Routes } from "react-router-dom";
import { Suspense, lazy } from "react";
import "./App.css";
const PublicRoute = lazy(() => import("./Routes/PublicRoute"));
const PrivateRoute = lazy(() => import("./Routes/PrivateRoute"));
const MainLayout = lazy(() => import("./Modules/MainLayout"));
const Login = lazy(() => import("./Modules/Login"));
const Dashboard = lazy(() => import("./Modules/Dashboard"));
const Videos = lazy(() => import("./Modules/Videos"));
const Records = lazy(() => import("./Modules/Records"));
const VideoPage = lazy(() => import("./Modules/VideoPage"));
const PlayVideoPage = lazy(() => import("./utils/PlayVideoPage"));

function App() {
  return (
    <Suspense
      fallback={
        <p className='d-flex justify-content-center align-items-center text-light vh-100'>
          Loading
        </p>
      }
    >
      <Routes>
        <Route element={<PublicRoute />}>
          <Route path='/login' element={<Login />} />
        </Route>
        <Route
          element={
            // <PrivateRoute>
            <MainLayout />
            // </PrivateRoute>
          }
        >
          <Route index element={<Navigate to='/dashboard' />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/records' element={<Records />} />
          <Route path='/videos' element={<Videos />} />
          <Route path='/videos/:id' element={<VideoPage />} />
          <Route path='/play-video/:id' element={<PlayVideoPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
