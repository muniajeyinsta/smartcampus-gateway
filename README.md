# Smart Campus Services

## Setup
1. `npm run install:all`
2. Copy `server/.env.example` to `server/.env` and `client/.env.example` to `client/.env`, then fill values.
3. MongoDB must run as a replica set (Atlas, or local `mongod --replSet rs0` then `rs.initiate()`), because booking approval uses transactions.
4. Terminal 1: `npm run dev:server`   Terminal 2: `npm run dev:client`
5. Check http://localhost:5000/api/health and http://localhost:5173
