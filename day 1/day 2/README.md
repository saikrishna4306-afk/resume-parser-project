# Day 2 – Resume Upload and File Reading

## Objective
The goal of Day 2 is to extend the job application form by allowing users to upload their resume and read the file content using JavaScript.

## Features Implemented
- Added a resume upload input field to the form.
- Captured the uploaded file using JavaScript.
- Used the FileReader API to read the contents of the uploaded file.
- Displayed the resume text in the browser console.

## Technologies Used
- HTML
- JavaScript
- FileReader API

## Concepts Learned
- HTML file input element
- File object in JavaScript
- Accessing uploaded files using `files[0]`
- FileReader API
- Reading text files in the browser
- Handling file uploads with JavaScript

## How the System Works

1. The user opens the job application form.
2. The user enters their name, email, and phone number.
3. The user uploads a resume file.
4. The user clicks the submit button.
5. JavaScript captures the uploaded file.
6. The FileReader API reads the file content.
7. The resume text is printed in the browser console.

## Example Flow

User Uploads Resume
        ↓
JavaScript Captures File
        ↓
FileReader Reads File
        ↓
Resume Text Extracted
        ↓
Text Printed in Console

## Example Console Output

Name: Ravi  
Email: ravi@gmail.com  
Phone: 9999999999  

Uploaded File: resume.txt

Resume Text:
John Doe  
Email: john@gmail.com  
Phone: 9876543210  

## Project Structure

day2
│
├── index.html
├── script.js
└── README.md

## Conclusion

Day 2 introduces file upload functionality and teaches how to read file contents using the FileReader API. This step is important for building a resume parsing system that can extract information from uploaded resumes.