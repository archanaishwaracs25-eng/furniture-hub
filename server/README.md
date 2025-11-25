PM2 process manager setup for the backend

Quick start (dev):

1. From the `server` folder you can start the server directly:

```bash
cd '/home/ip/Documents/buyer interface/server'
npm run start
```

2. Start with pm2 (recommended for persistent dev background process):

```bash
cd '/home/ip/Documents/buyer interface/server'
# pm2 is installed as a local dependency, use npx to run it
npx pm2 start index.js --name buyer-server --watch
npx pm2 save
```

3. Make pm2 auto-start at system boot (requires sudo):

Run the command printed by `npx pm2 startup`. On this machine it was:

```bash
sudo env PATH=$PATH:/usr/bin /home/ip/Documents/buyer\ interface/server/node_modules/pm2/bin/pm2 startup systemd -u ip --hp /home/ip
```

After running that, run:

```bash
sudo pm2 save
```

Useful commands:

```bash
# view status
npx pm2 status

# view logs
npx pm2 logs buyer-server

# stop or delete the process
npx pm2 stop buyer-server
npx pm2 delete buyer-server
```

Notes
- `pm2` was installed locally into the `server` folder so no global `npm i -g pm2` is required. You can install globally if you prefer.
- If port 5000 is already in use, stop the other process before starting pm2 (e.g. `ss -ltnp | grep :5000` and `kill <pid>`).
- The project provides convenient npm scripts in `server/package.json`:
  - `npm run pm2-start`
  - `npm run pm2-save`
  - `npm run pm2-stop`
  - `npm run pm2-delete`
