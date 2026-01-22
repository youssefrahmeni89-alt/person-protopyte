// server.js - Main Application File
// This file demonstrates all Mongoose CRUD operations and database queries

import mongoose from 'mongoose';
import connectDB from './db.js';
import Person from './Person.js';

// Connect to MongoDB
await connectDB();

// ============================================
// 1. CREATE AND SAVE A RECORD
// ============================================
// This function creates a single person document and saves it to the database
async function createAndSavePerson() {
  try {
    // Create a new person instance using the Person model constructor
    // The object passed contains the fields that match the Person schema
    const person = new Person({
      name: 'John Doe',
      age: 30,
      favoriteFoods: ['pizza', 'pasta', 'salad']
    });

    // Save the document to the database
    // The save() method returns a promise when using async/await
    const savedPerson = await person.save();
    console.log('✓ Person saved:', savedPerson);
    return savedPerson;
  } catch (error) {
    console.error('✗ Error saving person:', error.message);
  }
}

// ============================================
// 2. CREATE MANY RECORDS WITH MODEL.CREATE()
// ============================================
// This function creates multiple person documents at once using the create() method
async function createManyPeople() {
  try {
    // Array of person objects to insert into the database
    // Model.create() takes an array and saves all documents in one operation
    const arrayOfPeople = [
      {
        name: 'Alice Johnson',
        age: 25,
        favoriteFoods: ['sushi', 'ramen', 'dumplings']
      },
      {
        name: 'Bob Smith',
        age: 35,
        favoriteFoods: ['burger', 'fries', 'hotdog']
      },
      {
        name: 'Mary Williams',
        age: 28,
        favoriteFoods: ['tacos', 'burritos', 'enchiladas']
      },
      {
        name: 'Mary Williams',
        age: 32,
        favoriteFoods: ['chicken', 'rice', 'beans']
      }
    ];

    // Create all documents at once and save to database
    const createdPeople = await Person.create(arrayOfPeople);
    console.log('✓ Multiple people created:', createdPeople.length, 'records');
    return createdPeople;
  } catch (error) {
    console.error('✗ Error creating people:', error.message);
  }
}

// ============================================
// 3. FIND ALL PEOPLE WITH A GIVEN NAME
// ============================================
// This function searches for all people matching a specific name
async function findPeopleByName(name) {
  try {
    // Model.find() searches for all documents matching the query
    // Returns an array of matching documents
    const people = await Person.find({ name: name });
    console.log(`✓ Found ${people.length} person(s) named ${name}:`, people);
    return people;
  } catch (error) {
    console.error('✗ Error finding people:', error.message);
  }
}

// ============================================
// 4. FIND ONE PERSON WITH FAVORITE FOOD
// ============================================
// This function finds the first person who likes a specific food
async function findPersonByFood(food) {
  try {
    // Model.findOne() returns only the first document matching the query
    // This uses MongoDB's ability to search within arrays
    const person = await Person.findOne({ favoriteFoods: food });
    console.log(`✓ Found person who likes ${food}:`, person);
    return person;
  } catch (error) {
    console.error('✗ Error finding person by food:', error.message);
  }
}

// ============================================
// 5. FIND PERSON BY ID
// ============================================
// This function finds a specific person using their MongoDB _id
async function findPersonById(personId) {
  try {
    // Model.findById() searches for a document by its unique _id field
    // _id is automatically created by MongoDB for every document
    const person = await Person.findById(personId);
    console.log('✓ Found person by ID:', person);
    return person;
  } catch (error) {
    console.error('✗ Error finding person by ID:', error.message);
  }
}

// ============================================
// 6. FIND, EDIT, AND SAVE (Classic Update)
// ============================================
// This function finds a person, modifies their data, and saves the changes
async function addFavoriteFood(personId) {
  try {
    // Step 1: Find the person by ID
    const person = await Person.findById(personId);
    
    if (!person) {
      console.log('✗ Person not found');
      return null;
    }

    // Step 2: Modify the document
    // Push "hamburger" to the favoriteFoods array
    person.favoriteFoods.push('hamburger');

    // Important: Since favoriteFoods is an array of strings (not Mixed type),
    // mongoose automatically tracks changes. However, if you declared it as Array
    // without specifying [String], you would need to use:
    // person.markModified('favoriteFoods');

    // Step 3: Save the modified document back to the database
    const updatedPerson = await person.save();
    console.log('✓ Person updated with new food:', updatedPerson);
    return updatedPerson;
  } catch (error) {
    console.error('✗ Error updating person:', error.message);
  }
}

// ============================================
// 7. FIND AND UPDATE USING FINDONEANDUPDATE()
// ============================================
// This function finds a person by name and updates their age in one operation
async function updatePersonAgeByName(personName) {
  try {
    // Model.findOneAndUpdate() finds a document and updates it in one operation
    // Parameters:
    //   1. Query object: { name: personName }
    //   2. Update object: { age: 20 }
    //   3. Options: { new: true } returns the updated document instead of the original
    const updatedPerson = await Person.findOneAndUpdate(
      { name: personName },
      { age: 20 },
      { new: true }
    );
    console.log('✓ Person updated:', updatedPerson);
    return updatedPerson;
  } catch (error) {
    console.error('✗ Error updating person:', error.message);
  }
}

// ============================================
// 8. DELETE ONE DOCUMENT BY ID
// ============================================
// This function deletes a person from the database using their ID
async function deletePersonById(personId) {
  try {
    // Model.findByIdAndRemove() finds a document by ID and deletes it
    // Alternative: Model.findByIdAndDelete() works similarly
    const deletedPerson = await Person.findByIdAndRemove(personId);
    console.log('✓ Person deleted:', deletedPerson);
    return deletedPerson;
  } catch (error) {
    console.error('✗ Error deleting person:', error.message);
  }
}

// ============================================
// 9. DELETE MANY DOCUMENTS
// ============================================
// This function deletes all people with a specific name
async function deletePeopleByName(name) {
  try {
    // Model.remove() (or Model.deleteMany()) deletes all matching documents
    // It passes the result to the callback containing operation details
    const result = await Person.deleteMany({ name: name });
    console.log(`✓ Deleted ${result.deletedCount} person(s) named ${name}`);
    return result;
  } catch (error) {
    console.error('✗ Error deleting people:', error.message);
  }
}

// ============================================
// 10. CHAIN SEARCH QUERY HELPERS
// ============================================
// This function chains multiple query methods to filter and format results
async function findPeopleWhoLikeBurritos() {
  try {
    // Chain query helpers:
    // .find() - search for documents with 'burritos' in favoriteFoods
    // .sort({ name: 1 }) - sort results by name in ascending order (1 = ascending, -1 = descending)
    // .limit(2) - limit results to 2 documents
    // .select('-age') - exclude the age field from results (minus sign means exclude)
    // .exec() - execute the query and return a promise
    const results = await Person.find({ favoriteFoods: 'burritos' })
      .sort({ name: 1 })
      .limit(2)
      .select('-age')
      .exec();
    
    console.log('✓ People who like burritos (sorted, limited, age hidden):', results);
    return results;
  } catch (error) {
    console.error('✗ Error finding people with burrito preference:', error.message);
  }
}

// ============================================
// DEMONSTRATION: Run all operations
// ============================================
async function runDemo() {
  console.log('\n=== MONGOOSE CRUD OPERATIONS DEMO ===\n');

  // 1. Create and save one person
  console.log('1. Creating and saving a person...');
  const savedPerson = await createAndSavePerson();
  
  // 2. Create many people
  console.log('\n2. Creating many people...');
  const createdPeople = await createManyPeople();
  
  // 3. Find all people with name "Mary Williams"
  console.log('\n3. Finding all people named "Mary Williams"...');
  await findPeopleByName('Mary Williams');
  
  // 4. Find one person who likes burritos
  console.log('\n4. Finding one person who likes burritos...');
  await findPersonByFood('burritos');
  
  // 5. Find person by ID (using the first created person)
  if (savedPerson && savedPerson._id) {
    console.log('\n5. Finding person by ID...');
    await findPersonById(savedPerson._id);
    
    // 6. Add favorite food to this person
    console.log('\n6. Adding hamburger to person\'s favorite foods...');
    await addFavoriteFood(savedPerson._id);
  }
  
  // 7. Update person's age by name
  console.log('\n7. Updating Alice Johnson\'s age to 20...');
  await updatePersonAgeByName('Alice Johnson');
  
  // 8. Chain query helpers to find burrito lovers
  console.log('\n8. Finding burrito lovers (with sorting and limiting)...');
  await findPeopleWhoLikeBurritos();
  
  // 9. Delete all people named "Mary Williams"
  console.log('\n9. Deleting all people named "Mary Williams"...');
  await deletePeopleByName('Mary Williams');
  
  // 10. Delete a specific person by ID
  if (createdPeople && createdPeople[0] && createdPeople[0]._id) {
    console.log('\n10. Deleting a person by ID...');
    await deletePersonById(createdPeople[0]._id);
  }
  
  // Close database connection
  console.log('\n=== DEMO COMPLETE ===\n');
  await mongoose.connection.close();
  console.log('✓ Database connection closed');
}

// Run the demonstration
runDemo().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
