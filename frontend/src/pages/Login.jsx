import { useState } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handlelogin = async () => {
        const data = {
            username : username, password : password
        };

        try {
            const response = await fetch("http://localhost:8000/login", {
                method : "POST",
                headers: {
                    "Content-Type" : "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (response.ok) {
                setMessage("Login successful!");
                localStorage.setItem("user_id", result.id);
                setTimeout(() => {
                    window.location.href = "/notes";
                }, 1000);
            } else {
                setMessage("Error: " + result.detail);
            }
        } catch (error) {
            setMessage("Error connecting to backend");
        }
    };

    return (
        <Box sx={{width: 300, margin: "auto", marginTop:10, textAlign: "center"}}>
            <Typography variant="h5" gutterBottom>Login</Typography>
            <TextField label="Username" variant="outlined" fullWidth margin="normal" value={username} onChange={(e) => setUsername(e.target.value)}/>
            <TextField label="Password" variant="outlined" fullWidth margin="normal" value={password} onChange={(e) => setPassword(e.target.value)}/>
            <Button variant="contained" color="primary" fullWidth sx={{marginTop: 2}} onClick={handlelogin}>Login</Button>
            <Button variant="text" sx={{marginTop:1}} onClick={() => window.location.href = "/register"}>Don't have an account? Register</Button>

            {message && (
                <Typography sx={{marginTop: 2}} color={message.includes("success") ? "green" : "red"}> {message}</Typography>
            )}
        </Box>

    );
}

export default Login;