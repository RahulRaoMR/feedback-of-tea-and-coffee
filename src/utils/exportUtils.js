export const handleExportFeedback = () => {
  try {
    // Get feedback data from localStorage
    const feedbackData = JSON.parse(localStorage.getItem('feedbackData') || '[]');
    
    // Define CSV headers
    const headers = [
      'Date',
      'Time',
      'Machine ID',
      'Rating',
      'Beverage Type',
      'Comment',
      'Name',
      'Employee ID'
    ];

    // Convert feedback data to CSV rows
    const rows = feedbackData.map(item => [
      item.date || new Date(item.timestamp).toLocaleDateString(),
      item.time || new Date(item.timestamp).toLocaleTimeString(),
      item.machineId || '',
      item.rating || '',
      item.beverageType || '',
      (item.comment || '').replace(/,/g, ';'), // Replace commas in comments with semicolons
      item.name || '',
      item.employeeId || ''
    ]);

    // Combine headers and rows
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    // Create and trigger download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `feedback_report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error('Error exporting data:', error);
    alert('Error exporting data. Please try again.');
  }
}; 