# MongoDB Atlas Setup Instructions

## To Run the Application, You Need MongoDB

### Option 1: Use MongoDB Atlas (Cloud - Recommended)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get your connection string
5. Update `.env` file with:

```
MONGO_URI='mongodb+srv://your-username:your-password@your-cluster.mongodb.net/person-db?retryWrites=true&w=majority'
```

### Option 2: Local MongoDB (Requires Installation)

1. Install MongoDB Community Edition: https://www.mongodb.com/try/download/community
2. Start MongoDB service
3. Update `.env` file with:

```
MONGO_URI='mongodb://localhost:27017/person-db'
```

### Option 3: MongoDB Local (Container)

```bash
# Using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

Then update `.env`:

```
MONGO_URI='mongodb://localhost:27017/person-db'
```

---

## Quick Test Setup with Test Credentials

If you want to quickly test with Atlas, you can use:

```
MONGO_URI='mongodb+srv://testuser:test123@cluster0.mongodb.net/testdb?retryWrites=true&w=majority'
```

After updating `.env`, run:

```bash
npm run server
```

You should see output like:

```
✓ MongoDB connected successfully
=== MONGOOSE CRUD OPERATIONS DEMO ===
✓ Person saved: { _id: ..., name: 'John Doe', ... }
✓ Multiple people created: 4 records
... and more operations
```
