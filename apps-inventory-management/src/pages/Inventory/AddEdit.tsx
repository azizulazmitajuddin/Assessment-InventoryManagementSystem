import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Box, Button, Stack, TextField, Typography, IconButton } from "@mui/material";

import CustomSnackbar from "../../components/Snackbar";
import { createInventory, getInventoryById, updateInventory } from "../../services/inventoryService";

export default function AddEditInventory() {
    const navigate = useNavigate();
    const {id} = useParams<{id: string}>();

    const [name, setName] = useState("");
    const [quantity, setQuantity] = useState<number | null>(null);

    const [showToast, setShowToast] = useState(false);

    // ** handlers
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const payload = { name, quantity };
            const data = id?  await updateInventory(parseInt(id), payload) : await createInventory(payload);
            if (data) setShowToast(true);
            setTimeout(()=>{
                setShowToast(false);
                navigate('/');
            }, 1000)
            
        } catch (error) {
            console.error("Error creating inventory:", error);
        } 
    };

    const handleBack = () => navigate('/');

    // ** useEffects
    useEffect(() => {
        if (id) {  
            const fetchInventoryData = async (inventoryId: number) => {
                try {
                    const data = await getInventoryById(inventoryId);
                    if (data) {
                        setName(data.name);
                        setQuantity(data.quantity);
                    }
                } catch (error) {
                    console.error("Error fetching inventory data:", error);
                    navigate('/');
                }
            }
            fetchInventoryData(parseInt(id));
        }
    }, [id, navigate]);

    return (
        <Box sx={{ p: 3 }}>
            <Stack direction="row" spacing={2} mb={3}>
                <IconButton onClick={handleBack} aria-label="back"><ArrowBackIcon /></IconButton>
                <Box sx={{textAlign: 'left'}}>
                    <Typography variant="h5" component="h1" fontWeight="bold">{id ? "Edit Inventory" : "Add New Inventory"}</Typography>
                    <Typography variant="caption" component="h1">Please complete all required fields.</Typography>
                </Box>
            </Stack>

            <Box component="form" onSubmit={handleSubmit} mx={6}>
                <Stack spacing={3}>
                    <TextField
                        label="Name"
                        fullWidth
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter inventory name..."
                    />
                    
                    <TextField
                        label="Quantity"
                        fullWidth
                        required
                        value={quantity || ''}
                        onChange={(e) => setQuantity(parseInt(e.target.value)||null)}
                        placeholder="Enter inventory quantity..."
                    />

                    <Stack direction="row" spacing={2} justifyContent="flex-end">
                        <Button type="button" variant="outlined" size="small" onClick={handleBack}>
                            Cancel
                        </Button>
                        <Button 
                            type="submit" variant="contained" size="small"
                            disabled={!name.trim() || quantity === null || quantity <= 0}
                        >
                            { id ? "Update" : "Submit" }
                        </Button>
                    </Stack>
                </Stack>
            </Box>

            <CustomSnackbar showToast={showToast} message={`Inventory ${id ? "updated" : "created"} successfully!`}/>
        </Box>
    );
}