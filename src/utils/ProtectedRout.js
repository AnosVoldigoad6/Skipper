import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ProtectedRout = ({ children }) => {
    const navigate = useNavigate();
    const token = localStorage.getItem("access_token");

    useEffect(() => {
        if (!token) {
            navigate("/login");
        }
    }, [navigate, token]);

    return token ? children : null;
};

export default ProtectedRout;
