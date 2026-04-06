📚 My Library Project
Description
This is a simple library management app built with TypeScript and HTML/CSS.
It allows users to add books, filter by category, search by title or author, and manage book availability.
There are two types of books:
Regular Book – shows basic info (title, author, category, availability)
Reference Book – same info plus a location code, revealed with a "Show More" button.
Features
Add new books with a form
Prevent duplicate books
Search books by title or author (partial search included)
Filter books by category
Toggle availability status
Show location info for reference books only
Delete books
Responsive design for desktop and mobile
Tech Stack
TypeScript – for strong typing and class-based architecture
HTML & CSS – for layout and styling
Vanilla JS – for DOM manipulation and event handling
How to Use
Open index.html in your browser
Add books using the form
Search books with the search input
Filter by category using the dropdown
Toggle availability with the "Edit Status" button
Delete books with the "Delete" button
For reference books, click "Show More" to see the location
Project Structure
Copy code

/project-root
├─ index.html
├─ style.css
├─ main.ts
└─ README.md
Notes
The project demonstrates Object-Oriented Programming (OOP) concepts like inheritance and polymorphism
All DOM elements are generated dynamically
Buttons are handled after rendering to ensure functionality