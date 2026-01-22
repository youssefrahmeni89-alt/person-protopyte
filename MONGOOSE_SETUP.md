# Person Database Project - Mongoose Setup Guide

## Overview

This project demonstrates complete MongoDB and Mongoose integration, implementing all CRUD operations and advanced query techniques.

## Project Structure

```
person-protopyte/
├── db.js                 # MongoDB connection setup
├── Person.js             # Person schema and model definition
├── server.js             # Main application with all CRUD operations
├── .env                  # Environment variables (add your MongoDB URI here)
├── package.json          # Project dependencies
└── ...other files
```

## Setup Instructions

### 1. Install Dependencies

First, install MongoDB and Mongoose packages:

```bash
npm install mongoose dotenv
```

### 2. Configure MongoDB URI

Edit the `.env` file and add your MongoDB Atlas connection string:

```
MONGO_URI='mongodb+srv://username:password@your-cluster.mongodb.net/person-db'
```

**Important Notes:**

- Replace `username`, `password`, and `your-cluster` with your actual MongoDB Atlas credentials
- Surround the URI with quotes (single or double)
- No spaces around the `=` sign
- The .env file is already in .gitignore for security

### 3. Create Indexes (Optional)

If you want to add email with unique constraint, update Person.js:

```javascript
email: {
  type: String,
  unique: true,
  sparse: true
}
```

## File Descriptions

### db.js

- Handles MongoDB connection using Mongoose
- Loads environment variables from .env
- Includes error handling and connection logging
- Uses `useNewUrlParser` and `useUnifiedTopology` options

### Person.js

- Defines the Person schema with three main fields:
  - **name** (String, required) - Person's name
  - **age** (Number, optional) - Person's age
  - **favoriteFoods** (Array of Strings) - List of favorite foods
- Includes createdAt timestamp
- Exports the Person model for use in other modules

### server.js

Complete demonstration of 10 Mongoose operations:

1. **createAndSavePerson()** - Create and save a single person
2. **createManyPeople()** - Create multiple people with Model.create()
3. **findPeopleByName()** - Find all people with a given name
4. **findPersonByFood()** - Find one person with favorite food
5. **findPersonById()** - Find person by MongoDB \_id
6. **addFavoriteFood()** - Find, edit, and save pattern
7. **updatePersonAgeByName()** - Update using findOneAndUpdate()
8. **deletePersonById()** - Delete using findByIdAndRemove()
9. **deletePeopleByName()** - Delete many documents
10. **findPeopleWhoLikeBurritos()** - Chain query helpers (.find().sort().limit().select().exec())

## Running the Application

### Run the Mongoose Demo

```bash
npm run server
```

This will:

- Connect to MongoDB
- Create sample people
- Demonstrate all CRUD operations
- Display results in the console
- Close the connection

### Expected Output

```
✓ MongoDB connected successfully

=== MONGOOSE CRUD OPERATIONS DEMO ===

1. Creating and saving a person...
✓ Person saved: { _id: ..., name: 'John Doe', age: 30, ... }

2. Creating many people...
✓ Multiple people created: 4 records

... and so on
```

## Key Mongoose Concepts

### Schemas vs Models

- **Schema**: Defines document structure and validation rules
- **Model**: Constructor used to create and query documents

### CRUD Operations

- **Create**: `new Model()` + `.save()` or `Model.create()`
- **Read**: `Model.find()`, `Model.findById()`, `Model.findOne()`
- **Update**: `Model.findOneAndUpdate()` or find + edit + save
- **Delete**: `Model.findByIdAndRemove()`, `Model.deleteMany()`

### Query Chains

Multiple query helpers can be chained:

```javascript
Model.find()
  .sort() // Sort results
  .limit() // Limit number of results
  .select() // Choose which fields to return
  .exec(); // Execute the query
```

### Important Options

- `new: true` - Return updated document instead of original
- `sort({ name: 1 })` - 1 for ascending, -1 for descending
- `select('-age')` - Exclude age field (minus sign = exclude)

## Common Validation Rules

In schemas, you can add validators:

```javascript
name: {
  type: String,
  required: [true, 'Name is required'],
  minlength: [3, 'Name must be at least 3 characters'],
  maxlength: [50, 'Name cannot exceed 50 characters']
},
age: {
  type: Number,
  min: [0, 'Age must be positive'],
  max: [120, 'Age seems invalid']
}
```

## Troubleshooting

### Connection Issues

- Verify MONGO_URI is correct in .env
- Check network connectivity to MongoDB Atlas
- Ensure IP address is whitelisted in MongoDB Atlas

### Document Not Saving

- Verify required fields are provided
- Check that data types match schema definition
- Use `document.save()` not `document.create()`

### Query Returns No Results

- Double-check query parameters match actual data
- Use `console.log()` to debug query objects
- Verify collection has documents

## Security Best Practices

1. **Never commit .env file** - Already in .gitignore ✓
2. **Use environment variables** - Database credentials stored securely
3. **Validate user input** - Always validate before querying
4. **Use connection strings** - Never hardcode credentials

## Next Steps

- Add Express.js for REST API endpoints
- Implement user authentication
- Create API routes for CRUD operations
- Add error handling middleware
- Write unit tests for model methods

## Resources

- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [Mongoose Schema Validation](https://mongoosejs.com/docs/validation.html)
- [Mongoose Query Helpers](https://mongoosejs.com/docs/api/query.html)
