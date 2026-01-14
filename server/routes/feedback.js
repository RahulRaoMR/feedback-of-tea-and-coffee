const express = require('express');
const router = express.Router();
const createCsvStringifier = require('csv-writer').createObjectCsvStringifier;

router.get('/export', async (req, res) => {
  try {
    // Fetch feedback data from your database
    const feedbackData = await YourModel.find({}); // Replace with your actual database query

    // Define CSV headers
    const csvStringifier = createCsvStringifier({
      header: [
        { id: 'date', title: 'Date' },
        { id: 'rating', title: 'Rating' },
        { id: 'comment', title: 'Comment' },
        // Add other relevant fields
      ]
    });

    // Convert data to CSV format
    const csvData = csvStringifier.stringifyRecords(feedbackData);
    const headers = csvStringifier.getHeaderString();

    // Set response headers
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=feedback_export.csv');

    // Send the CSV data
    res.send(headers + csvData);

  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({ error: 'Failed to export data' });
  }
});

module.exports = router; 