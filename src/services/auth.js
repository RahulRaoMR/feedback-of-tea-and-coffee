// Simple user database structure in localStorage
const initializeDatabase = () => {
  if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify([]));
  }
};

// Add this function to initialize test users
const initializeTestUsers = () => {
  const testUsers = [
    {
      username: 'admin',
      password: 'admin123',
      role: 'admin',
      customerName: 'Admin User',
      email: 'admin@example.com'
    },
    {
      username: 'user',
      password: 'user123',
      role: 'user',
      customerName: 'Test User',
      email: 'user@example.com'
    }
  ];

  const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
  
  if (existingUsers.length === 0) {
    localStorage.setItem('users', JSON.stringify(testUsers));
  }
};

// Call this function when your app starts
initializeTestUsers();

export const authService = {
  login: (username, password) => {
    try {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find(u => 
        u.username.toLowerCase() === username.toLowerCase() && 
        u.password === password
      );
      
      if (user) {
        // Store current user info (except password)
        const { password: _, ...userInfo } = user;
        localStorage.setItem('currentUser', JSON.stringify(userInfo));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  },

  register: (userData) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.some(u => u.username === userData.username)) {
      return false; // User already exists
    }
    users.push(userData);
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  },

  logout: () => {
    localStorage.removeItem('currentUser');
  },

  isAuthenticated: () => {
    return localStorage.getItem('currentUser') !== null;
  },

  getCurrentUser: () => {
    return JSON.parse(localStorage.getItem('currentUser'));
  },

  // Add this method to check if user exists
  userExists: (username) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return users.some(u => u.username.toLowerCase() === username.toLowerCase());
  }
};

initializeDatabase(); 