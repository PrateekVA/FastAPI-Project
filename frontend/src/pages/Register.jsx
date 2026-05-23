import {useState} from "react";
import { TextField, Button, Box, Typography } from "@mui/material"

function Register(){
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    
    const handleRegister = async () => {
        const data = {
            username: username, password: password
        };
        try {
            const response = await fetch("http://localhost:8000/register", {
                method: "POST",
                headers: {
                    "Content-Type" : "application/json"
                },
                body: JSON.stringify(data)
            });
            if (response.ok) {
                setMessage("User registered successfully!");
            } else {
                const err = await response.json();
                setMessage("Error: " + err.detail);
            }
        } catch (error) {
            setMessage("Error connecting to backend");
        }
    };

    return (
        <Box sx = {{ width: 300, margin: "auto", marginTop: 10, textAlign: "center"}}>
            <Typography variant="h5" gutterBottom> Register </Typography>
            <TextField label="Username" variant="outlined" fullWidth margin="normal" value={username} onChange={(e) => setUsername(e.target.value)}/>
            <TextField label="Password" variant="outlined" fullWidth type="password" margin="normal" value={password} onChange={(e) => setPassword(e.target.value)}/>
            <Button variant="constained" color="primary" fullWidth sx={{marginTop:2}} onClick={handleRegister}>Register</Button>
            <Button variant="text" sx={{marginTop:1}} onClick={() => window.location.href ="/"}> Already have an account? Login</Button>

            {message && (
                <Typography sx={{marginTop: 2}} color={message.includes("successfully") ? "green" : "red"}> {message}</Typography>

            )}
        </Box>
    );
}

export default Register;