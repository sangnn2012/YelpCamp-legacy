# YelpCamp

A full-stack web application for campground reviews, built with Node.js, Express, and MongoDB.

## Features

- **User Authentication**: Register, login, logout with Passport.js
- **Campground Management**: Create, read, update, delete campgrounds
- **Comments**: Add, edit, delete comments on campgrounds
- **Authorization**: Only owners can edit/delete their content
- **Flash Messages**: User feedback for all actions
- **Input Validation**: Server-side validation with express-validator

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Template Engine**: EJS
- **Authentication**: Passport.js with passport-local-mongoose
- **Validation**: express-validator
- **Session Management**: express-session
- **Testing**: Jest with mongodb-memory-server

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local instance or MongoDB Atlas)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/YelpCamp.git
   cd YelpCamp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory (see `.env.example`):
   ```env
   DATABASEURL=mongodb://localhost:27017/yelp_camp
   SESSION_SECRET=your-super-secret-session-key
   PORT=3000
   ```

   For MongoDB Atlas:
   ```env
   DATABASEURL=mongodb+srv://<username>:<password>@cluster.mongodb.net/yelp_camp
   ```

4. **Start the application**
   ```bash
   npm start
   ```

5. **Open in browser**

   Navigate to `http://localhost:3000`

## Project Structure

```
YelpCamp/
├── app.js                 # Application entry point
├── package.json           # Dependencies and scripts
├── jest.config.js         # Jest test configuration
├── middleware/
│   ├── index.js           # Authorization middleware
│   └── validators.js      # Input validation rules
├── models/
│   ├── campGround.js      # Campground schema
│   ├── comment.js         # Comment schema
│   └── user.js            # User schema
├── routes/
│   ├── campgrounds.js     # Campground routes
│   ├── comments.js        # Comment routes
│   └── index.js           # Auth routes
├── views/
│   ├── campgrounds/       # Campground views
│   ├── comments/          # Comment views
│   └── partials/          # Shared components
├── public/
│   └── stylesheets/       # CSS files
└── tests/                 # Test files
    ├── setup.js           # Test configuration
    ├── validators.test.js # Validation tests
    ├── middleware.test.js # Middleware tests
    └── routes/            # Route tests
```

## API Routes

### Campgrounds
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/campgrounds` | List all campgrounds |
| POST | `/campgrounds` | Create new campground |
| GET | `/campgrounds/new` | New campground form |
| GET | `/campgrounds/:id` | Show campground details |
| GET | `/campgrounds/:id/edit` | Edit campground form |
| PUT | `/campgrounds/:id` | Update campground |
| DELETE | `/campgrounds/:id` | Delete campground |

### Comments
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/campgrounds/:id/comments/new` | New comment form |
| POST | `/campgrounds/:id/comments` | Create comment |
| GET | `/campgrounds/:id/comments/:comment_id/edit` | Edit comment form |
| PUT | `/campgrounds/:id/comments/:comment_id` | Update comment |
| DELETE | `/campgrounds/:id/comments/:comment_id` | Delete comment |

### Authentication
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/register` | Registration form |
| POST | `/register` | Create new user |
| GET | `/login` | Login form |
| POST | `/login` | Authenticate user |
| GET | `/logout` | Logout user |

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start the production server |
| `npm test` | Run all tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |

## Deployment

### Heroku

1. Create Heroku app:
   ```bash
   heroku create your-app-name
   ```

2. Set environment variables:
   ```bash
   heroku config:set DATABASEURL=your-mongodb-atlas-url
   heroku config:set SESSION_SECRET=your-production-secret
   ```

3. Deploy:
   ```bash
   git push heroku main
   ```

## Security Considerations

- Session secrets should be strong random strings (32+ characters)
- Never commit `.env` file to version control
- Use HTTPS in production
- MongoDB connection strings should use TLS
- Input validation prevents injection attacks
- Authorization middleware protects user content

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m 'Add your feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Acknowledgments

- Based on Colt Steele's Web Developer Bootcamp
- Bootstrap for styling
- MongoDB Atlas for database hosting
