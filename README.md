# 🍽️ TummyTab

A beautiful and intuitive food & drink expense tracker built with React. Track your daily food and beverage spending with a modern orange-themed interface.

## Features

- ✨ **Beautiful UI** - Modern design with orange color palette
- 📝 **Add Expenses** - Easy form to add food and drink expenses
- 📊 **Expense List** - View all your expenses in a clean list
- 💰 **Total Tracking** - See your total spending at a glance
- 🗂️ **Categories** - Organize expenses by food, drink, snack, dessert, or other
- 📅 **Date Tracking** - Record when you made each expense
- 💾 **Local Storage** - Your data persists between sessions
- 🗑️ **Delete Expenses** - Remove unwanted entries
- 📱 **Responsive** - Works great on desktop and mobile

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone or download this project
2. Navigate to the project directory:
   ```bash
   cd tummytab
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and go to `http://localhost:3000`

## Usage

1. **Add an Expense**: Click the "Add Food & Drink Expense" button
2. **Fill the Form**: Enter the item name, cost, category, and date
3. **Save**: Click "Add Expense" to save your entry
4. **View**: Your expenses will appear in the list below
5. **Delete**: Click the × button next to any expense to remove it
6. **Track Total**: See your total spending at the bottom

## Technologies Used

- **React 18** - Frontend framework
- **Vite** - Build tool and development server
- **CSS3** - Styling with custom orange theme
- **Local Storage** - Data persistence

## Project Structure

```
tummytab/
├── src/
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
└── README.md           # This file
```

## Customization

The app uses a beautiful orange color palette that can be easily customized by modifying the CSS variables in `src/index.css`:

- Primary Orange: `#ff6b35`
- Light Orange: `#ff8c42`
- Background Orange: `#ffd4c4`

## Future Enhancements

- Export data to CSV/PDF
- Monthly/yearly reports
- Budget setting and alerts
- Multiple currency support
- Photo receipts
- Restaurant/venue tracking
- Nutritional information

## License

MIT License - feel free to use this project for personal or commercial purposes.

---

**Happy tracking! 🍕🥤**
