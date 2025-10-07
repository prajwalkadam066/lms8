# Local Setup Instructions for XAMPP

Follow these steps to run the LicenseHub application on your local computer with XAMPP:

## Prerequisites
- XAMPP installed with MySQL running
- Node.js installed (v18 or higher)

## Step 1: Download the Code
1. Click the three dots menu (⋮) in Replit
2. Select "Download as zip"
3. Extract the zip file to your desired location

## Step 2: Create .env File
In the project root folder, create a file named `.env` with the following content:

```
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=
MYSQL_DATABASE=cybaemtechin_lms
PORT=5013
```

## Step 3: Setup MySQL Database
1. Open XAMPP Control Panel
2. Start MySQL
3. Open phpMyAdmin (http://localhost/phpmyadmin)
4. Create a new database named: `cybaemtechin_lms`
5. Import the database schema from `setup_mysql_database.sql`

## Step 4: Install Dependencies
Open terminal/command prompt in the project folder and run:
```bash
npm install
```

## Step 5: Run the Application
```bash
npm run dev
```

The application will start on http://localhost:5013

## Default Login Credentials
- **Admin**: rohan.bhosale@cybaemtech.com / password
- **Accounts**: accounts@cybaemtech.com / password

## Troubleshooting

### Port Already in Use
If port 5013 is already in use, change the PORT value in your `.env` file

### Database Connection Error
- Verify XAMPP MySQL is running
- Check database name matches: `cybaemtechin_lms`
- Verify username/password in `.env` file

### Module Not Found
Run `npm install` again to ensure all dependencies are installed
