🚀 Getting Started
1. Setup Database
Create a database (PostgreSQL, MySQL, SQLite, etc.) for the backend.

Add your database connection URL to the backend .env file as:

DATABASE_URL="your-database-connection-string"

Run migrations to set up tables:
cd server
npx prisma migrate deploy

2. Start Backend
Navigate to the backend folder:
cd backend
Install dependencies:
npm install
Start the backend server (default port 7000):
npm run start:dev


3. Configure Frontend
Navigate to the frontend folder:
cd client
Install dependencies:
npm install
Update your .env.local file in frontend root with:
NEXT_PUBLIC_API_URL="http://localhost:3001"  # Set to your backend URL and port
Start the frontend server (default port 3000):
npm run dev

4. Create a Sample Quiz
Use the frontend UI to create quizzes.

Or send a POST request to backend API endpoint /quiz with data:
{
  "title": "Sample Quiz",
  "questions": [
    {
      "text": "Is the sky blue?",
      "type": "BOOLEAN",
      "variants": []
    },
    {
      "text": "Your favorite color?",
      "type": "INPUT",
      "variants": []
    },
    {
      "text": "Select fruits",
      "type": "CHECKBOX",
      "variants": ["Apple", "Banana", "Orange"]
    }
  ]
}


🙌 Notes
Make sure backend and frontend ports don't conflict.

Restart servers after editing .env files.

The backend Prisma client uses DATABASE_URL for DB connection.

Frontend uses NEXT_PUBLIC_API_URL to send API requests.
