# Contacts API – Assignment 1

**Name:** Kamila Ahmadzada  
**Group:** SE-2530  
**Variant:** 8 – Contacts  
**Resource:** Contacts

## Description

This project is a simple REST API for managing contacts using Node.js. It supports creating, viewing, updating, and deleting contacts.

## Requirements

- Node.js
- No external packages required

## How to Run

1. Open the project folder in the terminal.
2. Run `npm install`.
3. Run `npm start`.
4. Open `http://localhost:3000` in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/contacts | Get all contacts |
| GET | /api/contacts/:id | Get one contact |
| POST | /api/contacts | Create a contact |
| PUT | /api/contacts/:id | Update a contact |
| PATCH | /api/contacts/:id | Partially update a contact |
| DELETE | /api/contacts/:id | Delete a contact |

## Data Fields

- name
- email
- phone
- group (family, friends, or work)

## Testing

The API was tested using Postman. The collection contains requests for the main endpoints and error cases.

## AI Assistance

ChatGPT was used for guidance, understanding the requirements, and troubleshooting during development. The project was tested by me.

