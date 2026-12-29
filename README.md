# cn5006

CN5006 Web and Mobile Application Development: weekly labs and portfolio tasks.

## Set up

1. Run `npm install` in this folder. It covers Weeks 1 to 5 and the Week 9 backend. Use Node 22 or later.
2. Copy `.env.example` to `.env` and put your MongoDB Atlas connection string in it, ending in `/Employee`. Without a `.env` file, the programs use MongoDB on your own computer.
3. Never put the connection string in the code. `.env` is ignored by Git, so the password stays private.

## How to run each week

| Week | Portfolio task | Command |
| --- | --- | --- |
| 1 | `week1/Portfolio.js` | `node week1/Portfolio.js` |
| 2 | `week2/queries.js` | `mongosh "connection string" week2/queries.js` |
| 3 | `week3/PortfolioTask.js` | `node week3/PortfolioTask.js` |
| 4 | `week4/PortfolioTask.js` | `node week4/PortfolioTask.js` |
| 5 | Last five routes in `week5/index.js` | `node week5/index.js`, then use `week5/requests.http` |
| 7 | `week7/src/DiscountCalculator.jsx` | `cd week7`, `npm install`, `npm run dev` |
| 8 | `week8/src/WeatherMoodWidget.jsx` | `cd week8`, `npm install`, `npm run dev` |
| 9 | `week9/frontend/src/EmpCount.jsx` | `node week9/backend/Server.js`, then in a second terminal `cd week9/frontend`, `npm install`, `npm run dev` |
| 10 | Library app in `week10` | `cd week10/backend`, `npm install`, `node Server.js`, then in a second terminal `cd week10/frontend`, `npm install`, `npm run dev` |
| 11 | `week11-calculator/src/Calculator.jsx` | `cd week11-calculator`, `npm install`, `npm run dev` |

The other files in each folder are the lab exercises for that week. Run `week3/index.js` and `week3/Exercise4.js` for Week 3, and `week4/index.js` for Week 4.

Weeks 5, 9 and 10 all use port 5000, so stop one before starting another.
`week4/index.js` deletes everyone aged 45 or over and adds new records each time it runs.
