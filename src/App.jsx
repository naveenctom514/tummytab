import React, { useState, useEffect } from 'react'

function App() {
  // Authentication states
  const [currentUser, setCurrentUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [showLogin, setShowLogin] = useState(true)
  const [showSignup, setShowSignup] = useState(false)
  
  // Form states
  const [loginData, setLoginData] = useState({ email: '', password: '' })
  const [signupData, setSignupData] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    confirmPassword: '' 
  })
  
  // User data states
  const [expenses, setExpenses] = useState([])
  const [budget, setBudget] = useState(0)
  const [showForm, setShowForm] = useState(false)
  const [showBudgetForm, setShowBudgetForm] = useState(false)
  const [editingExpense, setEditingExpense] = useState(null)
  const [editingBudget, setEditingBudget] = useState(false)
  const [showQuickAddPopup, setShowQuickAddPopup] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    category: 'food',
    date: new Date().toISOString().split('T')[0]
  })
  const [budgetData, setBudgetData] = useState({
    amount: '',
    period: 'monthly'
  })

  // Admin states
  const [allUsers, setAllUsers] = useState([])
  const [selectedUser, setSelectedUser] = useState(null)

  // Load users from localStorage on component mount and create admin if needed
  useEffect(() => {
    const savedUsers = localStorage.getItem('tummytab-users')
    let users = savedUsers ? JSON.parse(savedUsers) : []
    
    // Check if admin user exists, if not create it
    const adminExists = users.find(user => user.email === 'admin@tummytab.com')
    if (!adminExists) {
      const adminUser = {
        id: 1,
        name: 'Admin',
        email: 'admin@tummytab.com',
        password: 'admin123',
        createdAt: new Date().toISOString()
      }
      users = [adminUser, ...users]
      localStorage.setItem('tummytab-users', JSON.stringify(users))
    }
    
    setAllUsers(users)
  }, [])

  // Load current user data when user changes
  useEffect(() => {
    if (currentUser) {
      const userKey = `tummytab-user-${currentUser.id}`
      const savedExpenses = localStorage.getItem(`${userKey}-expenses`)
      const savedBudget = localStorage.getItem(`${userKey}-budget`)
      
      if (savedExpenses) {
        setExpenses(JSON.parse(savedExpenses))
      } else {
        setExpenses([])
      }
      
      if (savedBudget) {
        setBudget(JSON.parse(savedBudget))
      } else {
        setBudget(0)
      }
    }
  }, [currentUser])

  // Save expenses to localStorage whenever expenses change
  useEffect(() => {
    if (currentUser) {
      const userKey = `tummytab-user-${currentUser.id}`
      localStorage.setItem(`${userKey}-expenses`, JSON.stringify(expenses))
    }
  }, [expenses, currentUser])

  // Save budget to localStorage whenever budget changes
  useEffect(() => {
    if (currentUser) {
      const userKey = `tummytab-user-${currentUser.id}`
      localStorage.setItem(`${userKey}-budget`, JSON.stringify(budget))
    }
  }, [budget, currentUser])

  // Authentication functions
  const handleLoginInputChange = (e) => {
    const { name, value } = e.target
    setLoginData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSignupInputChange = (e) => {
    const { name, value } = e.target
    setSignupData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleLogin = (e) => {
    e.preventDefault()
    
    if (!loginData.email || !loginData.password) {
      alert('Please fill in all fields!')
      return
    }

    const user = allUsers.find(u => 
      u.email === loginData.email && u.password === loginData.password
    )

    if (user) {
      setCurrentUser(user)
      setIsAdmin(user.email === 'admin@tummytab.com')
      setLoginData({ email: '', password: '' })
    } else {
      alert('Invalid email or password!')
    }
  }

  const handleSignup = (e) => {
    e.preventDefault()
    
    if (!signupData.name || !signupData.email || !signupData.password || !signupData.confirmPassword) {
      alert('Please fill in all fields!')
      return
    }

    if (signupData.password !== signupData.confirmPassword) {
      alert('Passwords do not match!')
      return
    }

    if (allUsers.find(u => u.email === signupData.email)) {
      alert('User with this email already exists!')
      return
    }

    const newUser = {
      id: Date.now(),
      name: signupData.name,
      email: signupData.email,
      password: signupData.password,
      createdAt: new Date().toISOString()
    }

    const updatedUsers = [...allUsers, newUser]
    setAllUsers(updatedUsers)
    localStorage.setItem('tummytab-users', JSON.stringify(updatedUsers))

    setCurrentUser(newUser)
    setIsAdmin(false)
    setSignupData({ name: '', email: '', password: '', confirmPassword: '' })
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setIsAdmin(false)
    setExpenses([])
    setBudget(0)
    setSelectedUser(null)
  }

  const switchToSignup = () => {
    setShowLogin(false)
    setShowSignup(true)
  }

  const switchToLogin = () => {
    setShowSignup(false)
    setShowLogin(true)
  }

  // Expense functions
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.name.trim() || !formData.amount.trim()) {
      alert('Please fill in all fields!')
      return
    }

    if (editingExpense) {
      // Update existing expense
      setExpenses(prev => prev.map(expense => 
        expense.id === editingExpense.id 
          ? {
              ...expense,
              name: formData.name.trim(),
              amount: parseFloat(formData.amount),
              category: formData.category,
              date: formData.date
            }
          : expense
      ))
      setEditingExpense(null)
    } else {
      // Add new expense
      const newExpense = {
        id: Date.now(),
        name: formData.name.trim(),
        amount: parseFloat(formData.amount),
        category: formData.category,
        date: formData.date,
        timestamp: new Date().toISOString()
      }
      setExpenses(prev => [newExpense, ...prev])
    }
    
    // Reset form
    setFormData({
      name: '',
      amount: '',
      category: 'food',
      date: new Date().toISOString().split('T')[0]
    })
    
    // Close all popups and forms
    setShowForm(false)
    setShowQuickAddPopup(false)
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingExpense(null)
    setFormData({
      name: '',
      amount: '',
      category: 'food',
      date: new Date().toISOString().split('T')[0]
    })
  }

  const handleBudgetInputChange = (e) => {
    const { name, value } = e.target
    setBudgetData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleBudgetSubmit = (e) => {
    e.preventDefault()
    
    if (!budgetData.amount.trim()) {
      alert('Please enter a budget amount!')
      return
    }

    setBudget({
      amount: parseFloat(budgetData.amount),
      period: budgetData.period
    })
    
    setBudgetData({
      amount: '',
      period: 'monthly'
    })
    
    setShowBudgetForm(false)
    setEditingBudget(false)
  }

  const deleteExpense = (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      setExpenses(prev => prev.filter(expense => expense.id !== id))
    }
  }

  const editExpense = (expense) => {
    setEditingExpense(expense)
    setFormData({
      name: expense.name,
      amount: expense.amount.toString(),
      category: expense.category,
      date: expense.date
    })
    setShowForm(true)
  }

  const openBudgetPopup = () => {
    if (budget.amount > 0) {
      // Edit existing budget
      setEditingBudget(true)
      setBudgetData({
        amount: budget.amount.toString(),
        period: budget.period
      })
    } else {
      // Set new budget
      setEditingBudget(false)
      setBudgetData({
        amount: '',
        period: 'monthly'
      })
    }
    setShowBudgetForm(true)
  }

  const openQuickAddPopup = () => {
    setShowQuickAddPopup(true)
  }

  const closePopup = () => {
    setShowQuickAddPopup(false)
    setShowBudgetForm(false)
    setEditingBudget(false)
    setFormData({
      name: '',
      amount: '',
      category: 'food',
      date: new Date().toISOString().split('T')[0]
    })
    setBudgetData({
      amount: '',
      period: 'monthly'
    })
  }

  // Admin functions
  const loadUserData = (user) => {
    const userKey = `tummytab-user-${user.id}`
    const savedExpenses = localStorage.getItem(`${userKey}-expenses`)
    const savedBudget = localStorage.getItem(`${userKey}-budget`)
    
    return {
      expenses: savedExpenses ? JSON.parse(savedExpenses) : [],
      budget: savedBudget ? JSON.parse(savedBudget) : 0
    }
  }

  const selectUser = (user) => {
    setSelectedUser(user)
    const userData = loadUserData(user)
    setExpenses(userData.expenses)
    setBudget(userData.budget)
  }

  // Calculations
  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const remainingBudget = budget.amount - totalAmount
  const budgetPercentage = budget.amount > 0 ? (totalAmount / budget.amount) * 100 : 0

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  // If not logged in, show authentication
  if (!currentUser) {
    return (
      <div className="container">
        <h1 className="app-title">🍽️ TummyTab</h1>
        
        {showLogin ? (
          <div className="auth-form">
            <h2>🔐 Login</h2>
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={loginData.email}
                  onChange={handleLoginInputChange}
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  value={loginData.password}
                  onChange={handleLoginInputChange}
                  placeholder="Enter your password"
                  required
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  Login
                </button>
              </div>
            </form>
            <p className="auth-switch">
              Don't have an account? <button onClick={switchToSignup}>Sign up</button>
            </p>
            <div className="admin-note">
              <p><strong>Admin Login:</strong></p>
              <p>Email: admin@tummytab.com</p>
              <p>Password: admin123</p>
            </div>
          </div>
        ) : (
          <div className="auth-form">
            <h2>📝 Sign Up</h2>
            <form onSubmit={handleSignup}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={signupData.name}
                  onChange={handleSignupInputChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={signupData.email}
                  onChange={handleSignupInputChange}
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  value={signupData.password}
                  onChange={handleSignupInputChange}
                  placeholder="Enter your password"
                  required
                />
              </div>
              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={signupData.confirmPassword}
                  onChange={handleSignupInputChange}
                  placeholder="Confirm your password"
                  required
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  Sign Up
                </button>
              </div>
            </form>
            <p className="auth-switch">
              Already have an account? <button onClick={switchToLogin}>Login</button>
            </p>
          </div>
        )}
      </div>
    )
  }

  // Admin Dashboard
  if (isAdmin) {
    return (
      <div className="container">
        <div className="admin-header">
          <h1 className="app-title">🍽️ TummyTab Admin</h1>
          <div className="user-info">
            <span>Welcome, {currentUser.name} (Admin)</span>
            <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
          </div>
        </div>

        <div className="admin-content">
          <div className="users-list">
            <h2>👥 All Users</h2>
            {allUsers.filter(user => user.email !== 'admin@tummytab.com').map(user => {
              const userData = loadUserData(user)
              const userTotal = userData.expenses.reduce((sum, exp) => sum + exp.amount, 0)
              const userBudget = userData.budget.amount || 0
              
              return (
                <div 
                  key={user.id} 
                  className={`user-card ${selectedUser?.id === user.id ? 'selected' : ''}`}
                  onClick={() => selectUser(user)}
                >
                  <div className="user-info">
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                    <p>Joined: {formatDate(user.createdAt)}</p>
                  </div>
                  <div className="user-stats">
                    <div className="stat">
                      <span className="label">Budget:</span>
                      <span className="value">${userBudget.toFixed(2)}</span>
                    </div>
                    <div className="stat">
                      <span className="label">Spent:</span>
                      <span className="value">${userTotal.toFixed(2)}</span>
                    </div>
                    <div className="stat">
                      <span className="label">Remaining:</span>
                      <span className={`value ${userBudget - userTotal < 0 ? 'over-budget' : ''}`}>
                        ${(userBudget - userTotal).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {selectedUser && (
            <div className="selected-user-details">
              <h2>📊 {selectedUser.name}'s Details</h2>
              <div className="user-summary">
                <div className="summary-card">
                  <h3>Budget Overview</h3>
                  <div className="budget-display">
                    <div className="budget-amount">${budget.amount.toFixed(2)}</div>
                    <div className="budget-period">{budget.period} budget</div>
                  </div>
                  <div className="budget-progress">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ 
                          width: `${Math.min(budgetPercentage, 100)}%`,
                          backgroundColor: budgetPercentage > 90 ? '#ff4757' : budgetPercentage > 75 ? '#ffa502' : '#2ed573'
                        }}
                      ></div>
                    </div>
                    <div className="budget-stats">
                      <span>Spent: ${totalAmount.toFixed(2)}</span>
                      <span>Remaining: ${remainingBudget.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="expenses-list">
                <h3>Recent Expenses</h3>
                {expenses.length === 0 ? (
                  <div className="empty-state">
                    No expenses recorded yet.
                  </div>
                ) : (
                  expenses.slice(0, 10).map(expense => (
                    <div key={expense.id} className="expense-item">
                      <div className="expense-info">
                        <div className="expense-name">{expense.name}</div>
                        <div className="expense-details">
                          {expense.category} • {formatDate(expense.date)}
                        </div>
                      </div>
                      <div className="expense-amount">
                        ${expense.amount.toFixed(2)}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  // Regular User Dashboard
  return (
    <div className="container">
      <div className="user-header">
        <h1 className="app-title">🍽️ TummyTab</h1>
        <div className="user-info">
          <span>Welcome, {currentUser.name}!</span>
          <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
        </div>
      </div>
      
      {/* Budget Section - Prominent Display */}
      <div className="budget-section">
        <div className="budget-header">
          <h2>💰 Budget Tracker</h2>
          <button 
            className="budget-edit-btn"
            onClick={openBudgetPopup}
          >
            {budget.amount > 0 ? 'Edit Budget' : 'Set Budget'}
          </button>
        </div>
        
        {budget.amount > 0 ? (
          <div className="budget-display">
            <div className="budget-info">
              <div className="budget-amount">${budget.amount.toFixed(2)}</div>
              <div className="budget-period">{budget.period} budget</div>
            </div>
            <div className="budget-progress">
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ 
                    width: `${Math.min(budgetPercentage, 100)}%`,
                    backgroundColor: budgetPercentage > 90 ? '#ff4757' : budgetPercentage > 75 ? '#ffa502' : '#2ed573'
                  }}
                ></div>
              </div>
              <div className="budget-stats">
                <span className="spent">Spent: ${totalAmount.toFixed(2)}</span>
                <span className="remaining">Remaining: ${remainingBudget.toFixed(2)}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="no-budget">
            <p>No budget set yet. Set a budget to track your spending!</p>
          </div>
        )}
      </div>

      {/* Budget Popup Modal */}
      {showBudgetForm && (
        <div className="popup-overlay" onClick={closePopup}>
          <div className="popup-modal budget-popup" onClick={(e) => e.stopPropagation()}>
            <div className="popup-header">
              <h2>💰 {editingBudget ? 'Edit Budget' : 'Set Budget'}</h2>
              <button className="close-btn" onClick={closePopup}>×</button>
            </div>
            <form onSubmit={handleBudgetSubmit}>
              <div className="budget-form-content">
                <div className="form-group">
                  <label>Budget Amount ($)</label>
                  <input
                    type="number"
                    name="amount"
                    value={budgetData.amount}
                    onChange={handleBudgetInputChange}
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Budget Period</label>
                  <select
                    name="period"
                    value={budgetData.period}
                    onChange={handleBudgetInputChange}
                  >
                    <option value="weekly">📅 Weekly</option>
                    <option value="monthly">📅 Monthly</option>
                    <option value="yearly">📅 Yearly</option>
                  </select>
                </div>
              </div>
              <div className="popup-actions">
                <button type="button" className="btn btn-secondary" onClick={closePopup}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingBudget ? 'Update Budget' : 'Set Budget'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      <div className="expense-buttons">
        <button 
          className="quick-add-btn"
          onClick={openQuickAddPopup}
        >
          ⚡ Quick Add
        </button>
      </div>

      <form className={`expense-form ${showForm ? 'show' : ''}`} onSubmit={handleSubmit}>
        <h3>{editingExpense ? 'Edit Expense' : 'Add New Expense'}</h3>
        <div className="form-group">
          <label htmlFor="name">What did you eat/drink?</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="e.g., Coffee, Pizza, Sushi..."
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="amount">How much did it cost?</label>
          <input
            type="number"
            id="amount"
            name="amount"
            value={formData.amount}
            onChange={handleInputChange}
            placeholder="0.00"
            step="0.01"
            min="0"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleInputChange}
          >
            <option value="food">🍕 Food</option>
            <option value="drink">🥤 Drink</option>
            <option value="snack">🍿 Snack</option>
            <option value="dessert">🍰 Dessert</option>
            <option value="other">🍽️ Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={handleCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {editingExpense ? 'Update Expense' : 'Add Expense'}
          </button>
        </div>
      </form>

      <div className="expenses-list">
        <h3>Your Expenses</h3>
        
        {expenses.length === 0 ? (
          <div className="empty-state">
            No expenses yet! Add your first food or drink expense above.
          </div>
        ) : (
          expenses.map(expense => (
            <div key={expense.id} className="expense-item">
              <div className="expense-info">
                <div className="expense-name">{expense.name}</div>
                <div className="expense-details">
                  {expense.category} • {formatDate(expense.date)}
                </div>
              </div>
              <div className="expense-amount">
                ${expense.amount.toFixed(2)}
                <div className="expense-actions">
                  <button 
                    onClick={() => editExpense(expense)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#ff6b35',
                      cursor: 'pointer',
                      marginRight: '10px',
                      fontSize: '1.1rem'
                    }}
                    title="Edit expense"
                  >
                    ✏️
                  </button>
                  <button 
                    onClick={() => deleteExpense(expense.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#ff6b35',
                      cursor: 'pointer',
                      fontSize: '1.2rem'
                    }}
                    title="Delete expense"
                  >
                    ×
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {expenses.length > 0 && (
        <div className="total-section">
          <div>Total Spent</div>
          <div className="total-amount">${totalAmount.toFixed(2)}</div>
          {budget.amount > 0 && (
            <div className="budget-summary">
              <div className={`budget-status ${remainingBudget < 0 ? 'over-budget' : 'under-budget'}`}>
                {remainingBudget < 0 ? '⚠️ Over Budget' : '✅ Under Budget'}
              </div>
              <div className="budget-percentage">
                {budgetPercentage.toFixed(1)}% of budget used
              </div>
            </div>
          )}
        </div>
      )}

      {/* Quick Add Popup Modal */}
      {showQuickAddPopup && (
        <div className="popup-overlay" onClick={closePopup}>
          <div className="popup-modal quick-add-popup" onClick={(e) => e.stopPropagation()}>
            <div className="popup-header">
              <h2>⚡ Quick Add Expense</h2>
              <button className="close-btn" onClick={closePopup}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="quick-form-grid">
                <div className="form-group">
                  <label>What did you eat/drink?</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., Coffee, Pizza..."
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Amount ($)</label>
                  <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleInputChange}
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                  >
                    <option value="food">🍕 Food</option>
                    <option value="drink">🥤 Drink</option>
                    <option value="snack">🍿 Snack</option>
                    <option value="dessert">🍰 Dessert</option>
                    <option value="other">🍽️ Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="popup-actions">
                <button type="button" className="btn btn-secondary" onClick={closePopup}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Add Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
