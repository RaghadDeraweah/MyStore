# MyStore - E-Commerce Web Application

## Project Description

MyStore is a modern, full-featured e-commerce web application built with Angular. The application provides a seamless shopping experience with product browsing, detailed product views, shopping cart management, secure checkout with form validation, and order confirmation. This project demonstrates proficiency in Angular framework, component architecture, reactive forms, routing, and state management.

## Key Features and Functionalities

- **Product Catalog**: Browse a curated list of products with images, names, and prices
- **Product Details**: View detailed information about individual products including descriptions
- **Shopping Cart**: Add products to cart, update quantities, and remove items
- **Checkout Process**: Secure checkout form with comprehensive validation
- **Order Confirmation**: Confirmation page displaying order summary and customer name
- **Responsive Design**: Modern UI with clean, user-friendly interface
- **State Management**: Centralized cart state using RxJS BehaviorSubject
- **Routing**: Multi-page navigation with Angular Router

## Screens and Navigation Flow

The application follows a standard e-commerce user flow:

1. **Product List Page** (`/`)
   - Displays all available products in a grid layout
   - Each product shows image, name, and price
   - Users can click on products to view details or add directly to cart

2. **Product Details Page** (`/product/:id`)
   - Shows detailed product information
   - Allows users to select quantity and add to cart
   - Navigation back to product list

3. **Shopping Cart Page** (`/cart`)
   - Displays all items in the cart
   - Users can update quantities or remove items
   - Shows total price calculation
   - "Checkout" button navigates to checkout page

4. **Checkout Page** (`/checkout`)
   - Form with three required fields: Name, Address, and Credit Card
   - Real-time form validation with error messages
   - Order summary showing cart items and total
   - Submit button processes the order

5. **Order Confirmation Page** (`/confirmation`)
   - Displays confirmation message with customer name
   - Shows total order amount
   - Option to return to product list

## Technologies Used

- **Angular 17.3.0**: Core framework
- **TypeScript 5.4.2**: Programming language
- **RxJS 7.8.0**: Reactive programming for state management
- **Angular Router**: Client-side routing and navigation
- **Angular Reactive Forms**: Form handling and validation
- **Angular HttpClient**: HTTP client for data fetching
- **HTML5 & CSS3**: Markup and styling

## Project Structure

```
MyStore/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── cart/              # Shopping cart component
│   │   │   ├── checkout/          # Checkout form component
│   │   │   ├── confirmation/      # Order confirmation component
│   │   │   ├── product-details/   # Individual product view
│   │   │   ├── product-item/      # Product card component
│   │   │   └── product-list/      # Main product listing page
│   │   ├── models/
│   │   │   └── product.ts         # Product interface/type definition
│   │   ├── services/
│   │   │   ├── cart.service.ts    # Cart state management service
│   │   │   └── product.service.ts # Product data service
│   │   ├── app.component.ts       # Root component
│   │   ├── app.module.ts          # Root module
│   │   └── app-routing.module.ts  # Route configuration
│   ├── assets/
│   │   └── data.json              # Product data source
│   ├── index.html                 # Entry HTML file
│   └── styles.css                 # Global styles
├── angular.json                   # Angular CLI configuration
├── package.json                   # Dependencies and scripts
└── tsconfig.json                  # TypeScript configuration
```

### Main Files Description

- **`app-routing.module.ts`**: Defines all application routes
- **`product.service.ts`**: Fetches product data from JSON file
- **`cart.service.ts`**: Manages cart state using RxJS BehaviorSubject
- **`product.ts`**: TypeScript interface defining Product structure
- **`data.json`**: Static JSON file containing product catalog

## Instructions to Run the Project Locally

### Prerequisites

- Node.js (v14 or higher recommended)
- npm (Node Package Manager) or yarn
- Angular CLI (will be installed as a dev dependency)

### Installation Steps

1. **Clone or navigate to the project directory**
   ```bash
   cd MyStore
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   Or alternatively:
   ```bash
   ng serve
   ```

4. **Open your browser**
   - Navigate to `http://localhost:4200/`
   - The application will automatically reload if you change any source files


## Form Validation Rules

The checkout form implements comprehensive validation using Angular Reactive Forms:

### Name Field
- **Required**: Field cannot be empty
- **Minimum Length**: Must be at least 3 characters
- **Error Messages**:
  - "Name is required." (if empty)
  - "Name must be at least 3 characters." (if less than 3 characters)

### Address Field
- **Required**: Field cannot be empty
- **Minimum Length**: Must be at least 5 characters
- **Error Messages**:
  - "Address is required." (if empty)
  - "Address must be at least 5 characters." (if less than 5 characters)

### Credit Card Field
- **Required**: Field cannot be empty
- **Pattern Validation**: Must be exactly 16 digits (numeric only)
- **Max Length**: Limited to 16 characters
- **Error Messages**:
  - "Credit card is required." (if empty)
  - "Credit card must be 16 digits." (if pattern doesn't match)

### Form Submission
- Form is only submitted when all fields are valid
- Invalid fields are marked as touched to display error messages
- Order is processed and cart is cleared upon successful submission

