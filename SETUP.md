# Setup Instructions

## Step 1: Install Dependencies

```bash
npm install
```

यह command सभी packages install करेगी जैसे:
- Next.js
- React
- Framer Motion (animations के लिए)
- React Intersection Observer
- TypeScript
- Tailwind CSS

## Step 2: Run Development Server

```bash
npm run dev
```

फिर browser में खोलें: `http://localhost:3000`

## Note about Errors

अगर आपको TypeScript errors दिख रहे हैं (जैसे "Cannot find module 'framer-motion'"), तो यह normal है क्योंकि:

1. **Packages अभी install नहीं हुई हैं** - `npm install` चलाने के बाद ये errors गायब हो जाएंगी
2. **node_modules folder नहीं है** - यह `npm install` के बाद automatically बनेगा

## Build for Production

```bash
npm run build
npm start
```

## Troubleshooting

अगर कोई error आए:
1. `node_modules` folder delete करें
2. `npm install` फिर से चलाएं
3. `npm run dev` चलाएं

