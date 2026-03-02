import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import Layout from "../components/layout/Layout";
import Login from "../pages/auth/Login";
import Dashboard from "../pages/dashboard/Dashboard";
import TaskDetails from "../pages/dashboard/TaskDetails";
import ProtectedRoute from "./ProtectedRoute";
import LoadingSpinner from "../components/common/LoadingSpinner";
import Register from "../pages/auth/Register";

export default function AppRouter (){
    const {initializeAuth, loading} = useAuthStore();
    
    useEffect(() => {
        initializeAuth();
    }, [initializeAuth]);

    if(loading){
        return <LoadingSpinner/>;
    }

    return(
        <BrowserRouter>
            <Routes>
                {/*Ruta raíz que redirige a dashboard*/}
                <Route path="/" element={<Navigate to= "/dashboard" replace />}/>

                {/*Rutas públicas*/}
                <Route path="/login" element= {<Login/>}/>
                <Route path="/register" element= {<Register/>}/>

                {/*Rutas con layout compartido*/}
                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                        <Layout/>
                        </ProtectedRoute>
                    }
                >
                    <Route path="dashboard" element= {<Dashboard/>}/>
                    <Route path="tasks/:taskId" element= {<TaskDetails/>}/>
                </Route>

                {/*Ruta para manejar rutas no encontradas*/}
                <Route path="*" element= {<Navigate to= "/dashboard" replace/>}/>

            </Routes>
        </BrowserRouter>
    );
}