# 📸 Real-Time Gallery Interaction Task

A high-performance, real-time photo gallery built with **React**, **Vite**, and **InstantDB**. Users can explore high-quality images from the Unsplash API, react with a dynamic emoji picker, and engage in real-time threaded comments.

---

## ✨ Features

- **Dynamic Photo Discovery**: Fetches high-resolution images from Unsplash with search functionality.
- **Cinematic Modal View**: A centered vertical layout for viewing images in detail.
- **Real-Time Reactions**: Integrated `emoji-picker-react` allowing users to add any emoji as a reaction.
- **Instant Comments**: Real-time messaging system powered by InstantDB.
- **Optimistic UI**: Reactions and comments appear instantly for the user while syncing in the background.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop using Tailwind CSS.

---

## 🛠️ Tech Stack

- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS
- **Database**: [InstantDB](https://www.instantdb.com/) (Graph-based Real-time Database)
- **API**: Unsplash API
- **Icons/Components**: `emoji-picker-react`, `lucide-react` (optional)

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18 or higher)
- An Unsplash Developer Account (for API Key)
- An InstantDB App ID

### 2. Installation
Clone the repository and install dependencies:
```bash
git clone <your-repo-url>
cd real-time-gallery
npm install

```
### 3.Environment Variables
- Create a .env file in the root directory and add your credentials
VITE_UNSPLASH_KEY=your_unsplash_access_key
VITE_INSTANTDB_APP_ID=your_instant_db_id


### 4. Run Locally
npm run dev
The app will be available at http://localhost:5173.


📦 Deployment
Deploy to Vercel
Push your code to GitHub.

Import the project into Vercel.

Crucial: Add the VITE_UNSPLASH_KEY and VITE_INSTANTDB_APP_ID to the Environment Variables section in the Vercel dashboard.

Vercel will automatically build and deploy your site.


📂 Project Structure
## 📂 Project Structure

```text
root/
├── public/
├── src/
│   ├── Components/
│   │   ├── Gallery/
│   │   │   ├── Gallery.jsx
│   │   │   ├── ImageCard.jsx
│   │   │   └── ImageModal.jsx
│   ├── services/
│   │   └── instantdb.js
│   ├── store/
│   │   ├── useAppStore.js
│   │   └── useUserStore.js
│   ├── App.jsx
│   └── main.jsx
├── .env
├── package.json
└── README.md
```
## Developed with ❤️ by Chaitanya.
*real-Time Gallery Interaction Task - 2026*