import { useState } from 'react';
import { Container, Box, Typography, CssBaseline, Stack } from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Header from './components/Header';
import Card from './components/Card';
import Form from './components/Form';
import './App.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  const [message, setMessage] = useState('');

  const handleFormSubmit = (formData) => {
    console.log('Form submitted:', formData);
    setMessage(`Thank you, ${formData.name}! Your message has been sent.`);
  };

  const handleHeaderAction = () => {
    alert('Header button clicked!');
  };

  const cardData = [
    {
      title: 'React',
      description: 'A JavaScript library for building user interfaces',
      image: 'https://picsum.photos/345/200?random=1',
      primaryActionText: 'Learn More',
      secondaryActionText: 'Share',
    },
    {
      title: 'Material-UI',
      description: 'React components for faster and easier web development',
      image: 'https://picsum.photos/345/200?random=2',
      primaryActionText: 'Explore',
      secondaryActionText: 'Docs',
    },
    {
      title: 'Vite',
      description: 'Next generation frontend tooling for fast development',
      image: 'https://picsum.photos/345/200?random=3',
      primaryActionText: 'Get Started',
      secondaryActionText: 'GitHub',
    },
  ];

  const formFields = [
    { name: 'name', label: 'Name', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'message', label: 'Message', type: 'text', required: true, multiline: true, rows: 4 },
  ];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Header
        title="My React Application"
        actionButtonText="Contact"
        onActionClick={handleHeaderAction}
      />

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Cards Section */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" component="h2" sx={{ mb: 3, textAlign: 'center' }}>
            Our Technologies
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: 'repeat(3, 1fr)'
              },
              gap: 3
            }}
          >
            {cardData.map((card, index) => (
              <Box key={index}>
                <Card
                  title={card.title}
                  description={card.description}
                  image={card.image}
                  primaryActionText={card.primaryActionText}
                  secondaryActionText={card.secondaryActionText}
                  onPrimaryAction={() => console.log(`${card.title} - Primary action`)}
                  onSecondaryAction={() => console.log(`${card.title} - Secondary action`)}
                />
              </Box>
            ))}
          </Box>
        </Box>

        {/* Form Section */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h2" sx={{ mb: 3, textAlign: 'center' }}>
            Contact Us
          </Typography>
          <Form
            title="Send us a message"
            fields={formFields}
            onSubmit={handleFormSubmit}
            submitButtonText="Send Message"
          />
          {message && (
            <Typography
              variant="body1"
              sx={{ mt: 2, textAlign: 'center', color: 'success.main' }}
            >
              {message}
            </Typography>
          )}
        </Box>
      </Container>
    </ThemeProvider>
  );
}

export default App;
