# parkinsjack.netlify.app

My portfolio site: **[parkinsjack.netlify.app](https://parkinsjack.netlify.app)**

- **Ask My AI:** a chat box that answers questions about me, running on Claude through a Netlify Function with rate limits and an input cap
- **NBA model:** an interactive version of my win percentage regression
- **Easter eggs:** a few hidden games. Go find them

Plain HTML, CSS and JavaScript, no framework. The chatbot's profile text and my resume PDF are left out of this repo.

## Run it

```
npm install
npx netlify-cli dev
```

Set `ANTHROPIC_API_KEY` in your environment to turn on the chat.
