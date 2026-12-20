# FRAGMENTS OF TIME

## Project Overview

Fragments of Time is a web application that allows users to discover and explore paintings using artwork information from The Metropolitan Museum of Art Collection API. Users can browse artworks from the Met's European Paintings department, view artwork information, and save artworks to their personal collection with their own notes.

The application is developed using Laravel, React, and Inertia.js, with SQLite as its default database.

## Project Objectives

- Allow users to discover different paintings.
- Display artwork information such as titles, artists, dates, mediums, and images.
- Allow users to register and log in to their accounts.
- Allow users to manage their personal collection.
- Handle API failures without breaking the website.
- Provide a simple and user-friendly art browsing experience.

## Technologies Used

| Technology | Purpose |
|---|---|
| Laravel 13 | Backend framework |
| PHP 8.3 | Backend programming language |
| Laravel Fortify | Registration, login, logout, and password reset |
| React 19 + TypeScript | Frontend user interface |
| Inertia.js 3 | Connects Laravel and React |
| SQLite (default) | Database management system |
| Met Museum Collection API | Provides artwork information |
| Tailwind CSS 4 | Frontend styling |
| Vite | Frontend development and build tool |
| Pest | Automated testing |
| Git and GitHub | Version control and collaboration |

## Main Features

### 1. Artwork Discovery
Browse paintings from the Met's European Paintings department (department 11). Results are paginated at 20 or more objects per page.

### 2. Featured Artworks
The Home page highlights selected paintings with links to the artwork's page on the Met website.

### 3. Artwork Information
Explore artwork information, including titles, artists, dates, mediums, and images.

### 4. User Authentication
Create an account, log in, log out, and reset your password securely.

### 5. My Collection
Manage a personal collection by:

- Saving artworks.
- Viewing saved artworks.
- Adding or editing personal notes (up to 1,000 characters).
- Removing saved artworks.

### 6. Account Settings
Update your profile, change your password, switch appearance, and delete your account.

## API Attribution

Artwork data and images are retrieved from The Metropolitan Museum of Art Collection API. The Met's Open Access images are available under CC0 (public domain). No API key is required.

Website: https://www.metmuseum.org

API documentation: https://metmuseum.github.io/

## Installation and Setup

Follow these instructions to run Fragments of Time on your local computer.

### Prerequisites

Make sure the following tools are installed:

- PHP 8.3 or higher (with the SQLite extension enabled)
- Composer
- Node.js and npm
- Git

### Step 1: Clone the Repository

Open your terminal and run:

```bash
git clone https://github.com/oblijandacrystal/IT_110_FINAL_PROJECT.git
```

### Step 2: Open the Project Folder

```bash
cd IT_110_FINAL_PROJECT
```

### Step 3: Install PHP Dependencies

```bash
composer install
```

### Step 4: Install Frontend Dependencies

```bash
npm install
```

### Step 5: Configure the Environment File

Create your `.env` file by copying the example:

```bash
copy .env.example .env
```

On macOS or Linux, use `cp .env.example .env` instead.

Generate the Laravel application key:

```bash
php artisan key:generate
```

The default `.env` already uses SQLite, so no database credentials are needed:

```
DB_CONNECTION=sqlite
CACHE_STORE=database
SESSION_DRIVER=database
```

To use PostgreSQL or MySQL instead, change the `DB_*` values in `.env` to your own database details.

**Important:** Do not share or upload your `.env` file to GitHub because it may contain private credentials.

### Step 6: Run Database Migrations

```bash
php artisan migrate
```

If Laravel asks to create the SQLite database file, answer **yes**.

### Step 7: Run the Application

Open two terminals inside the project folder.

**Terminal 1 – Start Laravel**

```bash
php artisan serve
```

**Terminal 2 – Start Vite**

```bash
npm run dev
```

Open the local URL displayed by Laravel (usually http://127.0.0.1:8000) in your web browser.

Alternatively, run `composer run dev` to start everything with one command.

> The first visit to **Explore** may be slow while artworks are fetched from the Met API. Later visits are faster because responses are cached.

## Testing

To run the project's automated tests, use:

```bash
php artisan test
```

The existing Pest tests cover:

- Login, registration, and password reset.
- Profile and security settings.
- Dashboard access.

The My Collection CRUD tests should cover:

- Viewing a user's collection.
- Saving an artwork.
- Preventing duplicate artworks for the same user.
- Adding or editing a note.
- Preventing users from modifying another user's records.
- Removing a saved artwork.
- Allowing different users to save the same artwork.

Final test results should be updated after testing the complete application.

## Technical Implementation

### Public API Integration

The application uses Laravel's HTTP client, through `MetMuseumService`, to retrieve artwork information from the Met API. Every request has a timeout, responses are cached, and a longer-lived fallback copy is kept in case the API is unavailable.

| Request | Timeout | Cache duration | Fallback copy kept |
|---|---|---|---|
| Department object IDs (European Paintings, ID 11) | 20 s | 7 days | 30 days |
| Single artwork details | 10 s | 1 day | 7 days |
| Search | 10 s | 1 hour | 7 days |

Errors are logged and are not shown to the visitor as a crash. If the API fails, the service returns the fallback copy, or an empty result if none exists yet.

### User Authentication

Authentication is provided by Laravel Fortify. Users can register, log in, log out, and reset their password. Login attempts are rate limited, and passwords are hashed. Authentication protects the My Collection feature and ensures users can only manage their own saved records.

### My Collection CRUD

The collection uses a Laravel model, controller, and database migration to perform Create, Read, Update, and Delete operations. Each saved artwork is associated with a specific user, and a unique constraint on the user and artwork prevents duplicates.

| Operation | Route |
|---|---|
| Create – save an artwork | `POST /my-collection` |
| Read – view saved artworks | `GET /my-collection` |
| Update – add or edit a note | `PUT /my-collection/{id}` |
| Delete – remove an artwork | `DELETE /my-collection/{id}` |

Only the user ID, Met object ID, and note are stored. Artwork details are fetched from the cached Met API.

### Frontend Integration

React provides the user interface, while Inertia.js connects the React pages with the Laravel application.

## Known Limitations

- The `search()` method exists in `MetMuseumService`, but no page uses it yet.
- The Artwork Details page is static and is not connected to the API yet.

## Developers

Group Members:

- Crystal Carryle Oblijanda – Project Leader
- Daniel Jerald Cicat – Backend Development, API Integration, and Collection CRUD
- Keisha Castrodes – Frontend Design and User Interface
- Daisy Mae Lozano – Documentation

## Credits and Disclosure

This project uses third-party technologies and resources to support its development.

- **Met Museum Collection API** – Artwork information and images.
- **Laravel React Starter Kit** – Authentication pages, settings pages, layouts, sidebar, and starter tests.
- **Laravel and Laravel Fortify** – Backend framework and authentication.
- **React and Inertia.js** – Frontend library and frontend/backend integration.
- **Tailwind CSS** – Styling.
- **shadcn/ui and Radix UI** – UI components.
- **usehooks-ts** – `use-clipboard.ts` hook, included with the starter kit.
- **AI tools** – Claude (Anthropic) was used to review the code and help draft the project report and the caching fix.
- **Other templates and external code** – None

## Project Repository

GitHub: https://github.com/oblijandacrystal/IT_110_FINAL_PROJECT

Course: IT 110 – Web Systems and Technologies

Project: Fragments of Time

Section: AQIJ1

Academic Year: 2026

