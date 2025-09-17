import React, { useState } from 'react';
import { Button, TextField, Typography } from '@mui/material';

const FeedbackForm = ({ onSubmit }) => {
  const [feedback, setFeedback] = useState('');

  const handleInputChange = (event) => {
    setFeedback(event.target.value);
  };

  const handleSubmit = () => {
    onSubmit(feedback);
    setFeedback('');
    window.alert('Feedback submitted successfully!');
  };

  return (
    <>
      <div style={{ marginTop: '32px', marginBottom: '32px' }}>
        <Typography variant="h5" gutterBottom style={{ fontWeight: 780, color: 'black' }}>
          Provide Feedback
        </Typography>
        <TextField
          multiline
          rows={4}
          fullWidth
          variant="outlined"
          label="Feedback"
          value={feedback}
          onChange={handleInputChange}
          style={{ marginBottom: '16px' }}
        />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', backgroundColor: '#fff' }}>
        <Button
          variant="contained"
          color="primary"
          onClick={handleSubmit}
          sx={{
            backgroundColor: '#aa00ff', // Light pink color
            color: '#fff', // White text
            '&:hover': {
              backgroundColor: '#d500f9', // Lighter pink color on hover
            },
            fontSize: '14px',  // Adjust the font size as needed
            width: '200px', // Adjust the width of the button
          }}
        >
          Submit Feedback
        </Button>
      </div>
    </>
  );
};

export default FeedbackForm;
