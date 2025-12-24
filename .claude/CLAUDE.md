# YelpCamp Project Guide

## Overview
YelpCamp is a full-stack Node.js/Express web application for reviewing campgrounds. Users can create, view, edit, and delete campgrounds and comments. Features authentication with Passport.js.

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js 4.21+
- **Database**: MongoDB (via Mongoose 9.0+)
- **Templating**: EJS 3.1+
- **Authentication**: Passport.js 0.7+ with Local Strategy
- **Validation**: express-validator
- **Testing**: Jest with mongodb-memory-server
- **Linting**: ESLint 9
- **CSS**: Bootstrap 3.3.x (CDN)
- **Deployment**: Heroku

## Project Structure
```
YelpCamp/
├── app.js                 # Main entry point, middleware setup
├── seeds.js               # Database seeding script
├── package.json           # Dependencies
├── jest.config.js         # Jest test configuration
├── eslint.config.js       # ESLint configuration
├── models/                # Mongoose schemas
│   ├── campGround.js      # Campground model
│   ├── comment.js         # Comment model
│   └── user.js            # User model (with Passport plugin)
├── routes/                # Express route handlers
│   ├── index.js           # Auth routes (login, register, logout)
│   ├── campgrounds.js     # Campground CRUD
│   └── comments.js        # Comment CRUD
├── middleware/            # Custom middleware
│   ├── index.js           # Auth & ownership checks
│   └── validators.js      # Input validation rules
├── views/                 # EJS templates
│   ├── partials/          # Header, footer
│   ├── campgrounds/       # Campground views
│   └── comments/          # Comment views
├── public/                # Static assets
│   └── stylesheets/       # CSS files
└── tests/                 # Test files
    ├── setup.js           # Test configuration
    ├── validators.test.js # Validation tests
    ├── middleware.test.js # Middleware tests
    └── routes/            # Route tests
```

## Commands
```bash
npm start          # Start the server (node app.js)
npm test           # Run Jest tests
npm run test:watch # Run tests in watch mode
npm run test:coverage # Run tests with coverage
npm run lint       # Check code style
npm run lint:fix   # Auto-fix style issues
```

## Environment Variables
- `DATABASEURL` - MongoDB connection string (required)
- `SESSION_SECRET` - Session secret key (required in production)
- `PORT` - Server port (Heroku sets this)
- `IP` - Server IP (Heroku sets this)

## RESTful Routes

### Campgrounds
| Method | Path | Description |
|--------|------|-------------|
| GET | /campgrounds | List all campgrounds |
| GET | /campgrounds/new | New campground form |
| POST | /campgrounds | Create campground |
| GET | /campgrounds/:id | Show campground |
| GET | /campgrounds/:id/edit | Edit form |
| PUT | /campgrounds/:id | Update campground |
| DELETE | /campgrounds/:id | Delete campground |

### Comments (nested under campgrounds)
| Method | Path | Description |
|--------|------|-------------|
| GET | /campgrounds/:id/comments/new | New comment form |
| POST | /campgrounds/:id/comments | Create comment |
| GET | /campgrounds/:id/comments/:cid/edit | Edit form |
| PUT | /campgrounds/:id/comments/:cid | Update comment |
| DELETE | /campgrounds/:id/comments/:cid | Delete comment |

### Auth
| Method | Path | Description |
|--------|------|-------------|
| GET | /register | Registration form |
| POST | /register | Create user |
| GET | /login | Login form |
| POST | /login | Authenticate |
| GET | /logout | Logout |

## Database Models

### Campground
- `name`: String
- `price`: String
- `image`: String (URL)
- `description`: String
- `author`: { id: ObjectId, username: String }
- `comments`: [ObjectId] (refs Comment)

### Comment
- `text`: String
- `author`: { id: ObjectId, username: String }

### User
- `username`: String
- `password`: String (hashed via passport-local-mongoose)

## Middleware
- `isLoggedIn` - Requires authenticated user
- `checkCampgroundOwnership` - Verifies user owns campground
- `checkCommentOwnership` - Verifies user owns comment
- `validate` - Checks express-validator results

## Validation Rules
- Campground: name (required, max 100 chars), price (required), image (valid URL), description (required, max 5000 chars)
- Comment: text (required, max 500 chars)
- User: username (3-30 chars, alphanumeric), password (min 6 chars)
- All :id params validated as MongoDB ObjectIds

## Code Style
- Single quotes, semicolons required
- 4-space indentation
- async/await for all Mongoose operations
- ESLint enforced
