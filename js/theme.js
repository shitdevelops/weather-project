export function updateTheme(condition) {
  // Remove any previously applied weather themes from the body
  document.body.className = '';

  // Standardize the text to lowercase to match our CSS classes
  const weatherMode = condition.toLowerCase();

  // Apply a class based on the weather condition
  if (weatherMode === 'clear') {
    document.body.classList.add('theme-sunny');
  } else if (weatherMode === 'rain' || weatherMode === 'drizzle') {
    document.body.classList.add('theme-rainy');
  } else if (weatherMode === 'clouds') {
    document.body.classList.add('theme-cloudy');
  } else if (weatherMode === 'snow') {
    document.body.classList.add('theme-snowy');
  } else {
    document.body.classList.add('theme-default'); // Fallback theme
  }
}