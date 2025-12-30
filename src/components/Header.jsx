import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';

const Header = ({ title, onActionClick, actionButtonText }) => {
    return (
        <AppBar position="static" sx={{ mb: 4 }}>
            <Toolbar>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                    {title}
                </Typography>
                {actionButtonText && (
                    <Button color="inherit" onClick={onActionClick}>
                        {actionButtonText}
                    </Button>
                )}
            </Toolbar>
        </AppBar>
    );
};

export default Header;
