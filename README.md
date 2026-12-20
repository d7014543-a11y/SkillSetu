# SkillSetu – Skill Sharing Platform

## About the Project

SkillSetu is a responsive web-based skill-sharing platform that connects people who want to learn new skills with people who are willing to teach and share their knowledge.

The platform allows users to explore different skill categories, view skill providers, check their availability and location, and add their own skills to the platform.

It provides a simple and interactive interface that encourages community learning and knowledge exchange.

## Features

- **Explore Skills:** Browse different skills shared by community members.
- **Category Filtering:** Filter skill listings by Technology, Design, Education, Arts, and Lifestyle.
- **Add Your Skill:** Submit your personal skill details through an interactive form.
- **Form Validation:** Validates user names and 10-digit contact numbers.
- **Dynamic Skill Listings:** Displays skill information dynamically using JavaScript.
- **REST API Integration:** Uses Axios to communicate with JSON Server.
- **Data Storage:** Stores new skill listings in the local JSON database.
- **Responsive Design:** Supports desktop, tablet, and mobile screens.
- **Success and Error Messages:** Displays feedback when submitting skill information.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| Bootstrap 5 | Responsive layouts and components |
| JavaScript | Application functionality |
| Axios | HTTP requests and API communication |
| JSON Server | Local REST API |
| JSON | Storing skill information |
| Node.js and npm | Dependency management and server execution |

## Project Structure

```text
SkillSetu/
│
├── index.html       # Main webpage
├── style.css        # Website styling
├── script.js        # JavaScript functionality
├── db.json          # Sample skill database
├── package.json     # Project dependencies
├── package-lock.json
└── README.md        # Project documentation
```

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm (Node Package Manager)
- Visual Studio Code
- A modern web browser
- Internet connection for Bootstrap and Axios CDN resources

### Step 1: Download the Project

Download or clone the project repository and open the SkillSetu folder in Visual Studio Code.

### Step 2: Install Dependencies

Open the terminal inside the project folder and execute:

```bash
npm install
```

This installs the required JSON Server dependency.

### Step 3: Start the JSON Server

Run the following command:

```bash
npm start
```

The local REST API will start at:

```text
http://localhost:3000
```

### Step 4: Open the Website

Open `index.html` using the Live Server extension in Visual Studio Code.

**Important:** Keep the JSON Server terminal running while using the website. Avoid opening the HTML file directly using a `file://` URL.

## API Endpoints

The application communicates with the following REST API endpoints:

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | http://localhost:3000/skills | Retrieve all skill listings |
| POST | http://localhost:3000/skills | Add a new skill listing |

## How the Application Works

1. When the website loads, JavaScript sends a GET request to JSON Server.
2. The server retrieves the available skill information from `db.json`.
3. Skill listings are dynamically displayed as cards on the webpage.
4. Users can select category buttons to filter the displayed skills.
5. Users can fill out the Add Your Skill form with their details.
6. JavaScript validates the submitted information.
7. Axios sends a POST request to save the new skill.
8. JSON Server stores the new listing in `db.json`.
9. The application reloads the skill listings and displays the newly added skill.

## Skill Categories

The application supports the following categories:

- Technology
- Design
- Education
- Arts
- Lifestyle

## Sample Information

The project database includes six sample skill providers with information such as:

- Full name
- Skill category
- Skill description
- Available days and times
- Location
- Contact number

## Validation

The application includes the following validations:

- Full name must contain only English letters and spaces.
- All required fields must be completed.
- Contact number must contain exactly 10 digits.
- Invalid information is rejected with an appropriate error message.

## Testing

The following functionalities can be tested:

1. Start JSON Server using `npm start`.
2. Open the website through Live Server.
3. Verify that the six sample skill listings appear.
4. Test the category filtering buttons.
5. Submit a new skill using the form.
6. Verify that the success message appears.
7. Check whether the newly submitted skill appears on the webpage.
8. Verify that the new information is saved in `db.json`.

## Future Enhancements

- User registration and login functionality.
- Search skills by name or location.
- Skill provider profile pages.
- Direct messaging between learners and skill providers.
- Skill ratings and reviews.
- Online skill-learning sessions.
- Integration with a production database.

## Project Objective

The main objective of SkillSetu is to create a community-driven platform where people can share their knowledge, discover new talents, connect with others, and develop their skills through collaborative learning.

## Conclusion

SkillSetu demonstrates the practical implementation of frontend web development concepts, JavaScript DOM manipulation, asynchronous programming, REST API integration, and JSON-based data management.

The project provides a simple platform for connecting learners and skill providers while encouraging knowledge sharing and continuous learning.

---

**Project Name:** SkillSetu – Skill Sharing Platform

**Version:** 1.0.0

**Developed Using:** HTML, CSS, Bootstrap, JavaScript, Axios and JSON Server
