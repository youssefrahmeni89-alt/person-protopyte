// Person.js - Person Schema and Model
// This module defines the Person schema with validation and creates the Person model

import mongoose from 'mongoose';

// Define the Person schema
// A schema defines the structure and validation rules for Person documents
const personSchema = new mongoose.Schema({
  // name: String field, required - every person must have a name
  name: {
    type: String,
    required: [true, 'Name is required']
  },
  
  // age: Number field, optional - age of the person
  age: {
    type: Number,
    min: [0, 'Age must be positive']
  },
  
  // favoriteFoods: Array of strings - list of foods the person likes
  // Using [String] specifies that this is an array of string elements
  favoriteFoods: {
    type: [String],
    default: []
  },
  
  // createdAt: Timestamp - automatically set when document is created
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create and export the Person model
// A model is a constructor used to create and read documents from the database
const Person = mongoose.model('Person', personSchema);

export default Person;
