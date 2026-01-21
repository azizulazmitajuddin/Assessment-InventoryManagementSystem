import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { StorefrontTwoTone, DeleteOutline, EditOutlined, AddOutlined,  } from "@mui/icons-material";
import { Box, Button, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";

import CustomSnackbar from "../../components/Snackbar";

import type { InventoryProps } from "../../types/Inventory";
import { deleteInventory, getInventories } from "../../services/inventoryService";

export default function InventoryList () {
    const navigate = useNavigate();

    const [inventories, setInventories] = useState<InventoryProps[]>([]);
    const [showToast, setShowToast] = useState(false);

    // ** handlers
    const handleClick = () => navigate('/add');

    const handleDelete = async (id: number) => {
        try {
            const data = await deleteInventory(id);
            if (data) {
                setShowToast(true);
                setTimeout(() => {
                    setShowToast(false);
                    const updatedInventories = inventories.filter((inventory) => inventory.id !== id);
                    setInventories(updatedInventories);
                }, 1500);
            }
        } catch (error) {
            console.error("Error deleting inventory:", error);
        }
    }

    // ** useEffects
    useEffect(()=>{
        const loadInventory = async () => {
            const data = await getInventories();
            if (data) setInventories(data);
        }
        loadInventory();
    },[])

    return (
        <Box>
            <Stack direction='row' justifyContent='flex-start' alignItems='center' spacing={2} sx={{ fontWeight: 'bold', fontSize: '2rem' }}>
                <StorefrontTwoTone sx={{ m: 0, p:0, fontSize: '2.2rem' }}/> 
                <Box>Inventory Management System</Box>
            </Stack>
            <Stack mt={5} direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Box sx={{ fontWeight: 'bold', fontSize: '1.2rem' }}>Inventory List</Box>
                <Stack direction="row">
                    <Button variant="outlined" sx={{fontSize: '0.65rem'}} onClick={handleClick}>
                    <AddOutlined sx={{fontSize: '0.65rem', mr: 0.5}}/> Add Inventory</Button>
                </Stack>
            </Stack>
            <Table sx={{border: '1px solid #ccc', borderRadius: '8px'}}>
                <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                    <TableRow>
                        <TableCell sx={{ fontWeight: "bold" }}>No.</TableCell>
                        <TableCell sx={{ fontWeight: "bold" }}>Name</TableCell>
                        <TableCell sx={{ fontWeight: "bold" }}>Quantity</TableCell>
                        <TableCell sx={{ fontWeight: "bold" }}>Action</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {inventories.map((inventory, i)=>(
                        <TableRow key={inventory.id}>
                            <TableCell width={50}>{i + 1}</TableCell>
                            <TableCell>{inventory.name}</TableCell>
                            <TableCell width='25%'>{inventory.quantity}</TableCell>
                            <TableCell width={170}>
                                <Stack direction="row" spacing={1}>
                                    <Button variant="outlined" sx={{fontSize: '0.65rem'}} onClick={() => navigate(`/edit/${inventory.id}`)}>
                                        <EditOutlined  sx={{fontSize: '1rem', mr: 0.3}} />Edit
                                    </Button>
                                    <Button variant="contained" color="error" sx={{p: 0}} onClick={() => handleDelete(inventory.id)}>
                                        <DeleteOutline sx={{ fontSize:'1.2rem', mr: 0.5}}/>
                                    </Button>
                                </Stack>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            <Typography mt={2} variant="body2" color="textSecondary">
                {inventories.length === 0 && "No available inventories. Please add new inventory."}
            </Typography>


            <CustomSnackbar showToast={showToast} message={`Inventory deleted!`}/>
        </Box>
    );
}