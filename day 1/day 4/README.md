# Day 4 – Extracting Name and Improving Resume Parsing

## Objective

The goal of Day 4 is to improve the resume parsing system by extracting additional information from the resume text.
In this step, the system extracts the candidate's **name**, along with previously extracted **email** and **phone number**, and automatically fills the job application form.

---

## Features Implemented

* Reading resume file content
* Splitting resume text into lines
* Extracting the candidate name
* Detecting email using regular expressions
* Detecting phone number using regular expressions
* Automatically filling form fields (Name, Email, Phone)

---

## Technologies Used

* HTML
* JavaScript
* FileReader API
* Regular Expressions (Regex)
* Text Processing

---

## Concepts Learned

### 1. Text Splitting

Resume text is divided into multiple lines using JavaScript.

Example:

```id="y5n8zw"
const lines = text.split("\n");
```

This allows the program to process each line separately.

---

### 2. Name Extraction

In most resumes
