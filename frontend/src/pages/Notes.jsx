import { useState, useEffect } from "react";
import { TextField, Button, Box, Typography, Paper } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";


function Notes() {
    const [note, setNote] = useState("");
    const [notesList, setNotesList] = useState([]);
    const userId = localStorage.getItem("user_id");

    useEffect(() => {
        if (!userId) {
            window.location.href = "/";
        }
    }, []);

    useEffect(() => {
        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        try {
            const response = await fetch(`http://localhost:8000/notes/${userId}`);
            const data = await response.json();
            setNotesList(data);
        } catch (error) {
            console.log("Error fetching notes");
        }
    };

    const handleAddNote = async () => {
        const data = {
            content: note, user_id: parseInt(userId)
        };
        try {
            const response = await fetch("http://localhost:8000/add-note", {
                method: "POST",
                headers: {
                    "content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });
            if (response.ok) {
                setNote("");
                fetchNotes();
            }
        } catch (error){
            console.log("Error adding note");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("user_id");
        window.location.href = "/";
    }

    return (
        <Box sx={{width: "50%", margin: "auto", marginTop: 5}}>
            <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                <Button variant="outlined" color="error" startIcon={<LogoutIcon />} onClick={handleLogout}>Logout</Button>
            </Box>
            <Typography variant="h4" gutterBottom> Your Notes </Typography>
            <TextField label="Write a note..." fullWidth value={note} onChange={(e) => setNote(e.target.value)}/>
            <button variant="contained" sx={{marginTop:2}} onClick={handleAddNote}>Add Note</button>
            {notesList.map((n) => (
                <Paper key={n.id} sx={{padding: 2, marginTop:2}}>
                    <Typography>{n.content}</Typography>
                </Paper>
            ))}
        </Box>
    );
}
export default Notes;