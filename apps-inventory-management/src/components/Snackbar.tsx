import { 
    Snackbar,
    Alert
} from "@mui/material";

export default function ToastSnackbar({ showToast, message }: { showToast: boolean; message: string}) {
    return  (
        <Snackbar
            anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            open={showToast}
            key='toast'
        >
            <Alert
                severity="success"
                color="success"
                sx={{ width: "100%"}}
            >
                {message}
            </Alert>
        </Snackbar>
    )
}