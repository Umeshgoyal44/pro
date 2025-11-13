Meme search web application
Description;
It is built using React.js , Tailwind and API provided

PROJECT OVERVIEW;
The project is basically searches the memes. When we search the specific meme like "DISASTER GIRL" it will show all the memes related to it.

USED tech stacks:
1. React for UI (used React hooks (`useState', `useEffect`)
)
2. Tailwind CSS for responsive and modern UI styling
3. API for feteching the meme 

The application allows the user to search for memes by entering a keyword.  
It fetches meme data from the imgflip api and displays all the memes whose names match the search text.

Yeh API mujhe 100+ popular memes deti hai jisme:
Name  
Image URL  
Size  
Id  

--Jab user search button dabata hai:
Search keyword lowercase me convert hota hai  
Meme list filter hoti hai  
Sirf woh memes show hote hain jinke name me woh keyword milta hai  

Page ke start me:
Sirf search bar dikhai deta hai  
Koi meme show nahi hota (clean UI)

Maine Tailwind ka use kiya:
Responsive grid layout ke liye  
Search bar ko rounded + attractive banane ke liye  
Hover effects add karne ke liye  
Gradient background dene ke liye  

src/
├── components/
│ └── SearchBar.jsx
├── pages/
│ └── Home.jsx
├── App.jsx
├── main.jsx
└── index.css