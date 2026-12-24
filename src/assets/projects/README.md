# Project Media

Har project ki screenshots aur video yahan rakho.

## Screenshots

`src/assets/projects/<slug>/` folder mein images rakho. Site unhein khud load karti hai.

Slugs (project ke hisaab se):

- `csis-office-management`
- `hotel-management-system`
- `restaurant-management-system`
- `babyshophub`
- `web-development-projects`
- `upcoming-creations`

Examples:

```
src/assets/projects/csis-office-management/01-login.webp
src/assets/projects/csis-office-management/02-dashboard.webp
src/assets/projects/csis-office-management/03-complaints.webp
```

- Files naam ke hisaab se sort hoti hain, is liye `01-`, `02-` prefix use karo.
- Allowed formats: png, jpg, jpeg, webp, avif, gif.
- File ka naam hi caption ban jata hai. `02-dashboard.webp` -> "02 dashboard".
- Screenshots ko WebP mein rakho taake site fast rahe.

## Video

`src/data/projects.js` mein us project ka `video` field bharo.

YouTube link (recommended):

```js
video: "https://youtu.be/VIDEO_ID",
```

Ya MP4 file (public/videos/csis.mp4 ho to):

```js
video: "/videos/csis.mp4",
```

`video: ""` ho to player nahi dikhta.
