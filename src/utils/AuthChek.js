import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthCheck = ({ children }) => {
    const navigate = useNavigate();
    const token = localStorage.getItem("access_token");

    useEffect(() => {
        if (token) {
            navigate("/");
        }
    }, [navigate, token]);

    return !token ? children : null;
};

export default AuthCheck;
