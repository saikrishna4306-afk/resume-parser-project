# Day 3 – Resume Data Extraction Using Regex

## Objective

The goal of Day 3 is to extract useful information from the uploaded resume text.
After reading the resume file, the system identifies important details such as email address and phone number using Regular Expressions (Regex).

---

## Features Implemented

* Resume file upload
* Reading resume content using FileReader API
* Extracting email address from resume text
* Extracting phone number from resume text
* Automatically filling the form fields with extracted data

---

## Technologies Used

* HTML
* JavaScript
* FileReader API
* Regular Expressions (Regex)

---

## Concepts Learned

### 1. Regular Expressions (Regex)

Regex is used to find patterns inside text.

Example patterns used in this project:

Email detection pattern:

```
[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}
```

Phone number detection pattern:

```
\d{10}
```

These patterns allow the program to locate email addresses and phone numbers inside resume text.

---

### 2. Text Processing

The uploaded resume text is processed to identify structured information.

Example resume text:

```
John Doe
Email: john@gmail.com
Phone: 9876543210
Skills: JavaScript, React
```

The system extracts:

```
Name → John Doe
Email → john@gmail.com
Phone → 9876543210
```

---

### 3. Auto-Filling Form Fields

Once the data is extracted, the form fields are automatically populated.

This reduces manual data entry and improves the user experience.

---

## System Workflow

User Uploads Resume (.txt)
↓
FileReader Reads Resume Text
↓
Regex Detects Email
Regex Detects Phone Number
↓
Extracted Data Sent to Form Fields
↓
Form Automatically Filled

---

## Example Console Output

```
Resume Text:
John Doe
Email: john@gmail.com
Phone: 9876543210
```

Detected Data:

```
Email → john@gmail.com
Phone → 9876543210
```

---

## Project Structure

```
day3
│
├── index.html
├── script.js
└── README.md
```

---

## Conclusion

Day 3 introduces resume parsing using Regular Expressions.
The system now automatically extracts contact details from resume text and fills the job application form.
This step is essential for building automated job application systems and Applicant Tracking Systems (ATS).
