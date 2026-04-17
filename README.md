Population Dashboard (COMPX322 Assignment 2)
Overview

This project is an interactive population data dashboard built using JavaScript, HTML, and CSS.
It allows users to create multiple independent widgets that fetch and display population-related data in chart form using the Chart.js library.

Each widget retrieves data from the API Ninjas Population API and visualises it dynamically.

Features
Add multiple independent population widgets
Select:
Country (New Zealand, United Kingdom, China, India, Japan)
Data type (Population, Median Age, Density, Migrants)
Chart type (Bar, Line, Radar)
Fetch real-time data using asynchronous API requests
Display results using Chart.js graphs
Close/remove individual widgets
Responsive layout using CSS Flexbox
Status indicator for loading and error handling
Technologies Used
HTML5 (semantic structure)
CSS3 (layout and styling)
JavaScript (ES6+)
Object-Oriented Programming (classes)
Async/Await (API requests)
Chart.js (data visualisation)
API Ninjas (population dataset)
Project Structure
/project-folder
│
├── index.html        # Main dashboard page
├── style.css         # Styling for layout and widgets
├── app.js            # PopulationWidget class and logic
└── README.md         # Project documentation
How It Works
1. Dashboard

When the page loads, a dashboard is displayed with an “Add Widget” button.

2. Widgets

Each widget is an independent JavaScript class instance:

Contains dropdown menus for selecting options
Contains a canvas for Chart.js rendering
Handles its own API requests and state
3. Data Fetching

When the user clicks Load Data:

A request is sent to:
https://api.api-ninjas.com/v1/population
The selected country is passed as a query parameter
The response is parsed and stored inside the widget
4. Chart Rendering
Historical population data is extracted
Years are used as labels
Population values are used as dataset values
A Chart.js chart is rendered dynamically
Changing chart type updates the chart without refetching data
Key Design Decisions
Object-Oriented Design: Each widget is self-contained using a class
State Storage: API data is stored in this.data for reuse
Re-rendering Efficiency: Chart updates reuse stored data instead of re-fetching
Error Handling: Basic error messages are displayed if API calls fail
Reusability: Multiple widgets can run independently on the same page