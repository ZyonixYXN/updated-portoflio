# Personal Portfolio Website

## Startup Instructions

1. Download the project files.
2. Open index.html in a web browser.
3. No installation or local server is required.

## Project Structure and Main Features

Pages:

- index.html - Personal portfolio and learning goals tracker
- projects.html - Project catalog with search and filtering
- weather.html - Weather dashboard using the Open-Meteo API

JavaScript Files:

- theme.js - Theme switching and persistence
- goals.js - Goal management and progress tracking
- projects.js - Project search and filtering
- weather.js - Weather API functionality

Main Features:

- Personal portfolio page
- Learning goals tracker
- Goal filtering
- Progress statistics and progress bar
- Light and Dark theme
- Project search and filtering
- Weather lookup using the Open-Meteo API
- Local Storage persistence
- Responsive design

## Test Cases

1. Empty Goal Input

Expected Result:
An error message is displayed and no goal is added.

Actual Result:
The error message appears and the goal is not added.

2. Duplicate Goal

Expected Result:
Duplicate goals are not allowed.

Actual Result:
The validation prevents the duplicate goal from being added.

3. Add New Goal

Expected Result:
The goal is added to the list and statistics are updated.

Actual Result:
The goal appears successfully and the progress updates correctly.

4. Page Reload

Expected Result:
Goals and theme are preserved after refreshing the page.

Actual Result:
Data is restored from Local Storage.

5. Active Goals Filter

Expected Result:
Only unfinished goals are displayed.

Actual Result:
Only active goals are shown.

6. Completed Goals Filter

Expected Result:
Only completed goals are displayed.

Actual Result:
Only completed goals are shown.

7. Delete Goal

Expected Result:
The selected goal is removed and progress is recalculated.

Actual Result:
The goal is deleted successfully and statistics update correctly.

8. Delete All Goals

Expected Result:
The goal list becomes empty and progress returns to 0%.

Actual Result:
All goals can be removed and statistics reset correctly.

9. Theme Switching

Expected Result:
The theme changes and remains selected after refreshing the page.

Actual Result:
The selected theme is saved and restored correctly.

10. Weather Search

Expected Result:
Weather information is displayed for a valid city.

Actual Result:
Current temperature and wind speed are retrieved and displayed successfully.

## Short Report

Difficulties:

The most challenging part of the project was working with JavaScript, particularly Local Storage, DOM manipulation, and API requests.

Solutions:

I researched documentation, tested features individually, and debugged the code step by step until each part worked correctly.

Unfinished Work:

Possible future improvements include adding more projects, displaying additional weather information, and supporting multiple languages.

## Sources and Tools

Sources:

- MDN Web Docs
- W3Schools
- Open-Meteo API Documentation

Tools Used:

- Visual Studio Code
- GitHub
- Browser Developer Tools

AI Usage:

AI tools were used to assist with code structure, debugging, and design improvements. All generated code was reviewed, tested, and verified by manually running the application and checking that the functionality worked as expected.