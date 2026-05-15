/**
 * Date Helper - src/templates/helpers/date.js
 * Format dates for display in templates
 */

export default function formatDate(date, format = 'MMMM DD, YYYY') {
  if (!date) return '';

  const dateObj = new Date(date);
  if (isNaN(dateObj)) return date;

  // Simple date formatting (can be extended)
  const options = {
    'YYYY-MM-DD': { year: 'numeric', month: '2-digit', day: '2-digit' },
    'MMMM DD, YYYY': { year: 'numeric', month: 'long', day: 'numeric' },
    'MMM DD': { month: 'short', day: 'numeric' },
    'YYYY': { year: 'numeric' }
  };

  const locale = 'en-US';
  const formatOptions = options[format] || options['MMMM DD, YYYY'];

  return dateObj.toLocaleDateString(locale, formatOptions);
}
