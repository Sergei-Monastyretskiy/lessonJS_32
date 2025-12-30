import { Card as MuiCard, CardContent, CardMedia, Typography, CardActions, Button } from '@mui/material';

const Card = ({ title, description, image, onPrimaryAction, onSecondaryAction, primaryActionText, secondaryActionText }) => {
    return (
        <MuiCard
            sx={{
                maxWidth: 345,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.2s',
                '&:hover': {
                    transform: 'scale(1.03)',
                }
            }}
        >
            {image && (
                <CardMedia
                    component="img"
                    height="200"
                    image={image}
                    alt={title}
                />
            )}
            <CardContent sx={{ flexGrow: 1 }}>
                <Typography gutterBottom variant="h5" component="div">
                    {title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    {description}
                </Typography>
            </CardContent>
            <CardActions>
                {primaryActionText && (
                    <Button size="small" variant="contained" onClick={onPrimaryAction}>
                        {primaryActionText}
                    </Button>
                )}
                {secondaryActionText && (
                    <Button size="small" onClick={onSecondaryAction}>
                        {secondaryActionText}
                    </Button>
                )}
            </CardActions>
        </MuiCard>
    );
};

export default Card;
