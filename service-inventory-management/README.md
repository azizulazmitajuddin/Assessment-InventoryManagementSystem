# Laravel Inventory Management Service

## Getting Started

This is a Laravel-based inventory management service. Follow the instructions below to set up and run the project locally.

## Prerequisites

Make sure you have the following installed on your system:

### 1. PHP (Version 8.1 or higher)

Check if PHP is installed:
```bash
php -v
```

If PHP is not installed:

**On macOS (using Homebrew):**
```bash
brew install php
```

**On Windows:**
Download PHP from [php.net](https://www.php.net/downloads) or use XAMPP/WAMP.

### 2. Composer (PHP Dependency Manager)

Check if Composer is installed:
```bash
composer -V
```

If Composer is not installed, download it from [getcomposer.org](https://getcomposer.org/download/) or install it:

**On macOS/Linux:**
```bash
curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer
```

**On Windows:**
Download and run the [Composer installer](https://getcomposer.org/Composer-Setup.exe).

### 3. Database (MySQL, PostgreSQL, or SQLite)

Make sure you have a database system installed. For development, SQLite is the easiest option as it's built into PHP.

## Installation

### Step 1: Clone the repository and navigate to the project directory

```bash
cd /path/to/service-inventory-management
```

### Step 2: Install PHP dependencies

```bash
composer install
```

This will install all the required PHP packages listed in `composer.json`.

### Step 3: Environment Configuration

Copy the environment file and configure your settings:

```bash
cp .env.example .env
```

Edit the `.env` file and configure your database settings:

```env
DB_CONNECTION=sqlite
# For SQLite, create a database file:
# DB_DATABASE=/absolute/path/to/database.sqlite

# Or for MySQL:
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_PORT=3306
# DB_DATABASE=inventory_management
# DB_USERNAME=your_username
# DB_PASSWORD=your_password
```

### Step 4: Generate Application Key

```bash
php artisan key:generate
```

This generates a unique application key for encryption.

### Step 5: Create Database (if using SQLite)

```bash
touch database/database.sqlite
```

## Running Migrations

Migrations set up your database structure. Run them with:

```bash
php artisan migrate
```

This command will:
- Create all necessary database tables
- Set up the schema for the inventory management system

If you want to seed the database with sample data:

```bash
php artisan db:seed
```

## Starting the Development Server

To start the Laravel development server:

```bash
php artisan serve
```

The application will be available at [http://localhost:8000](http://localhost:8000) by default.



-----------------------------------------------------



You can specify a different port if needed:

```bash
php artisan serve --port=8080
```

## Common Artisan Commands

Here are some useful Laravel Artisan commands:

```bash
# View all available commands
php artisan list

# Clear application cache
php artisan cache:clear

# Clear configuration cache
php artisan config:clear

# Clear route cache
php artisan route:clear

# Reset and re-run all migrations
php artisan migrate:fresh

# Reset migrations and run seeders
php artisan migrate:fresh --seed

# Create a new migration
php artisan make:migration create_example_table

# Create a new model
php artisan make:model ExampleModel

# Create a new controller
php artisan make:controller ExampleController
```

## Troubleshooting

### Common Issues:

1. **Permission errors**: Make sure the `storage` and `bootstrap/cache` directories are writable:
   ```bash
   chmod -R 775 storage bootstrap/cache
   ```

2. **Composer issues**: If you encounter composer errors, try:
   ```bash
   composer install --no-dev --optimize-autoloader
   ```

3. **Database connection errors**: 
   - Check your `.env` file settings
   - Ensure your database server is running
   - Verify database credentials

4. **Missing PHP extensions**: Install required extensions:
   ```bash
   # On macOS with Homebrew
   brew install php
   ```

5. **Artisan command not found**: Make sure you're in the project directory and PHP is in your PATH.

## Development Workflow

1. Start the development server: `php artisan serve`
2. Make changes to your code
3. If you modify database structure, create and run migrations:
   ```bash
   php artisan make:migration your_migration_name
   php artisan migrate
   ```
4. Clear cache if needed: `php artisan cache:clear`
