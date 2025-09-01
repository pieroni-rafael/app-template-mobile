# 🎨 CUSTOMIZATION GUIDE

This template has been genericized and is ready to be customized for your specific app. Here's what you need to know:

## 📋 WHAT'S BEEN GENERICIZED

### ✅ Ready-to-Use Components

- **Login/Signup pages** - Generic authentication forms
- **Settings page** - User profile and app settings
- **BottomNavigation** - Navigation with placeholder items
- **Firebase configuration** - Environment-based config
- **Base UI components** - Button, Toast, etc.

### 🏠 Template Pages (Customize These)

- **`Home.jsx`** - Generic welcome page with quick actions
- **`Dashboard.jsx`** - Generic dashboard with metrics cards
- Both demonstrate common patterns you can adapt

### ⚠️ App-Specific Pages (Replace These)

- **`Write.jsx`** - Writing/journaling functionality (REPLACE)
- **`Analysis.jsx`** - Text analysis features (REPLACE)
- **`Calendar.jsx`** - Calendar view for writing (REPLACE)

---

## 🔧 STEP-BY-STEP CUSTOMIZATION

### 1. **Update App Identity**

```json
// package.json
"name": "your-awesome-app"

// public/manifest.json
"name": "Your Awesome App",
"short_name": "YourApp",
"description": "Your app description"

// index.html
<title>Your Awesome App</title>
<meta name="description" content="Your app description" />
```

### 2. **Configure Firebase**

```bash
# Copy template and fill with your credentials
cp env.template .env

# Get credentials from Firebase Console
# https://console.firebase.google.com
```

### 3. **Update Navigation**

```jsx
// src/components/BottomNavigation.jsx
const navItems = [
  {
    label: "Dashboard", // Your label
    icon: Home, // Your icon
    path: "/dashboard", // Your route
  },
  // ... add your navigation items
];
```

### 4. **Replace App-Specific Pages**

**Option A: Delete the specific pages**

```bash
rm src/pages/Write.jsx
rm src/pages/Analysis.jsx
rm src/pages/Calendar.jsx
```

**Option B: Rename them as reference**

```bash
mv src/pages/Write.jsx src/pages/Write.jsx.backup
mv src/pages/Analysis.jsx src/pages/Analysis.jsx.backup
mv src/pages/Calendar.jsx src/pages/Calendar.jsx.backup
```

### 5. **Create Your Own Pages**

```jsx
// src/pages/YourFeature.jsx
import React from "react";
import { useAuth } from "@/lib/auth";

const YourFeature = () => {
  const { user } = useAuth();

  return (
    <div className="p-4">
      <h1>Your Feature</h1>
      <p>Build your app functionality here!</p>
    </div>
  );
};

export default YourFeature;
```

### 6. **Update App.jsx Routes**

```jsx
// src/App.jsx
import YourFeature from "@/pages/YourFeature";

// In your routes:
<Route
  path="/your-feature"
  element={
    <ProtectedRoute>
      <YourFeature />
    </ProtectedRoute>
  }
/>;
```

---

## 🎯 COMMON CUSTOMIZATION PATTERNS

### **Dashboard/Analytics Page**

```jsx
// Load your data
const [metrics, setMetrics] = useState({});

useEffect(() => {
  const loadData = async () => {
    // Your Firestore queries here
    const snapshot = await getDocs(collection(db, "your-collection"));
    // Process and set metrics
  };
  loadData();
}, []);

// Display your metrics
<div className="grid grid-cols-4 gap-4">{/* Your metric cards */}</div>;
```

### **List/Table Pages**

```jsx
// Load list data
const [items, setItems] = useState([]);

// Display list
{
  items.map((item) => (
    <div key={item.id} className="border p-4 rounded">
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </div>
  ));
}
```

### **Form Pages**

```jsx
// Use React state for forms
const [formData, setFormData] = useState({});

const handleSubmit = async (e) => {
  e.preventDefault();
  // Save to Firestore
  await setDoc(doc(db, "your-collection", docId), formData);
};
```

---

## 🚀 RECOMMENDED NEXT STEPS

### **1. Plan Your App Structure**

- What are your main features?
- How many pages do you need?
- What data will you store in Firestore?

### **2. Design Your Navigation**

- What should be in the bottom navigation?
- Do you need additional pages beyond the main nav?
- What's your default/home page?

### **3. Set Up Your Data Model**

```javascript
// Example Firestore collections structure
/users/{userId}
  - profile data
  - settings

/your-main-data/{itemId}
  - your app's main data
  - userId (for filtering)
  - createdAt, updatedAt
```

### **4. Customize the Theme**

- Update colors in `tailwind.config.js`
- Modify `index.css` for global styles
- Add your brand colors and fonts

### **5. Add Your Features**

- Build one feature at a time
- Use the existing patterns (loading states, error handling)
- Test on mobile devices regularly

---

## 💡 PRO TIPS

### **Firebase Best Practices**

- Use Firestore security rules to protect user data
- Index your queries for better performance
- For related data, use fields like ownerId, userId, projectId, etc.

### **UI/UX Tips**

- Keep the responsive design patterns
- Use loading states for better UX
- Implement error boundaries for production
- Always use shadcn components
- Always make reusable functions, components, helpers, utils, instead of repeating code

### **Performance**

- Lazy load pages with React.lazy()

---

## 🆘 TROUBLESHOOTING

### **"Firebase not connecting"**

- Check your `.env` file has all required variables
- Verify Firebase project is active
- Make sure Authentication and Firestore are enabled

### **"Pages not found"**

- Update your routes in `App.jsx`
- Check import paths are correct
- Verify page components export default

### **"Build errors"**

- Run `npm run lint` to check for issues
- Make sure all imports are valid
- Check for unused variables/imports

---

## 📖 USEFUL RESOURCES

- [Firebase Documentation](https://firebase.google.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Radix UI](https://ui.shadcn.com/docs/components)
- [Lucide Icons](https://lucide.dev/)

---

**🎉 Happy Building! Your template is ready to become an awesome app.**
