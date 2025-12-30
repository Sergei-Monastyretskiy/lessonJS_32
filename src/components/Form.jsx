import { useState } from 'react';
import { TextField, Button, Box, Typography, Alert } from '@mui/material';

const Form = ({ title, fields, onSubmit, submitButtonText = 'Submit' }) => {
    const [formData, setFormData] = useState(() => {
        const initialData = {};
        fields.forEach(field => {
            initialData[field.name] = '';
        });
        return initialData;
    });

    const [errors, setErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        fields.forEach(field => {
            if (field.required && !formData[field.name]) {
                newErrors[field.name] = `${field.label} is required`;
            }
            if (field.type === 'email' && formData[field.name] && !/\S+@\S+\.\S+/.test(formData[field.name])) {
                newErrors[field.name] = 'Email is not valid';
            }
        });
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSuccessMessage('');

        const newErrors = validateForm();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        onSubmit(formData);
        setSuccessMessage('Form submitted successfully!');
        // Reset form
        const resetData = {};
        fields.forEach(field => {
            resetData[field.name] = '';
        });
        setFormData(resetData);
    };

    return (
        <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
                maxWidth: 500,
                mx: 'auto',
                p: 3,
                bgcolor: 'background.paper',
                borderRadius: 2,
                boxShadow: 2
            }}
        >
            {title && (
                <Typography variant="h5" component="h2" sx={{ mb: 3 }}>
                    {title}
                </Typography>
            )}

            {successMessage && (
                <Alert severity="success" sx={{ mb: 2 }}>
                    {successMessage}
                </Alert>
            )}

            {fields.map((field) => (
                <TextField
                    key={field.name}
                    fullWidth
                    margin="normal"
                    label={field.label}
                    name={field.name}
                    type={field.type || 'text'}
                    required={field.required}
                    value={formData[field.name]}
                    onChange={handleChange}
                    error={!!errors[field.name]}
                    helperText={errors[field.name]}
                    multiline={field.multiline}
                    rows={field.rows || 1}
                />
            ))}

            <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{ mt: 2 }}
                size="large"
            >
                {submitButtonText}
            </Button>
        </Box>
    );
};

export default Form;
