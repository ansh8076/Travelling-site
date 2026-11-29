# Yumzo

Yumzo is a food discovery website built with Node.js, Express, EJS, MongoDB and Bootstrap. It lets users browse dish listings, view dish details, create and manage their own listings, and leave reviews.

## Existing functionality

- Browse food and dish listings
- View individual dish details
- User sign-up, login and logout
- Create, edit and delete listings (with ownership checks)
- Add and delete reviews with ratings
- Upload dish images through Cloudinary

## Technology

- **Frontend:** EJS, Bootstrap 5, CSS, JavaScript
- **Backend:** Node.js and Express
- **Database:** MongoDB with Mongoose
- **Authentication:** Passport.js
- **Image uploads:** Multer and Cloudinary

## Run locally

1. Clone the repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:

   ```env
   ATLASDB_URL=your_mongodb_connection_string
   SECRET=your_session_secret
   CLOUD_NAME=your_cloudinary_cloud_name
   CLOUD_API_KEY=your_cloudinary_api_key
   CLOUD_API_SECRET=your_cloudinary_api_secret
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:8080`.

## Render deployment

- **Build command:** `npm install`
- **Start command:** `npm start`
- Add `ATLASDB_URL`, `SECRET`, `CLOUD_NAME`, `CLOUD_API_KEY` and `CLOUD_API_SECRET` as environment variables in Render.

The application listens on Render's assigned `PORT` environment variable.

## Notes

This repository keeps its existing application scope and routes. The Yumzo update focuses on food-oriented presentation, wording and styling; it does not introduce new application features.