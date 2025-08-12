# Contact Form with Client-Side Validation

A responsive contact form with real-time validation for name, email, and message fields. Built with HTML, CSS, and JavaScript.

## Features

- Client-side validation for all form fields
- Real-time validation feedback
- Name validation (letters, spaces, hyphens, apostrophes only)
- Email format validation using regex
- Message field validation
- Error message display below each field
- Success message on valid submission
- Form reset functionality
- Responsive design
- Accessibility improvements

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Regular Expressions (Regex)

## Validation Rules

1. **Name Field**:
   - Required
   - Only letters, spaces, hyphens (-), and apostrophes (') allowed
   - Regex: `/^[a-zA-Z\s'-]+$/`

2. **Email Field**:
   - Required
   - Must be a valid email format
   - Regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`

3. **Message Field**:
   - Required
   - No specific format restrictions

