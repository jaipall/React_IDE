# CipherStudio Backend

Express.js backend API for CipherStudio IDE with MongoDB integration.

## Setup

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Create `.env` file:
   \`\`\`bash
   cp .env.example .env
   \`\`\`

3. Update MongoDB URI in `.env`

4. Start development server:
   \`\`\`bash
   npm run dev
   \`\`\`

## Scripts

- `npm run dev` - Start with nodemon
- `npm start` - Start production server

## API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project by ID
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

## Environment Variables

\`\`\`
MONGODB_URI=mongodb://localhost:27017/cipherstudio
PORT=5000
NODE_ENV=development
\`\`\`

## Dependencies

- Express.js
- MongoDB
- Mongoose
- CORS
- dotenv
\`\`\`

```json file="" isHidden
