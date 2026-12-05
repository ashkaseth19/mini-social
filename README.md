# Mini Social

A small React Native + TypeScript (Expo) practice app: demo signup/login, random photos, feed, posts, likes, comments and profile.

## Run
1. Install Node.js (LTS) and the Expo Go app on your phone.
2. `npm install`
3. `npx expo start`, then scan the QR code (phone and laptop on the same Wi-Fi).

If Expo Go says the SDK version is unsupported, update Expo Go.

To run in a browser instead (no phone): `npx expo start --web`.

## How it works
| File | What it does |
|---|---|
| `src/types.ts` | Shape of a post and comment |
| `src/storage.ts` | Made-up sample posts and saving on the device |
| `src/auth.ts`, `src/AuthScreen.tsx` | Demo signup and login |
| `src/PostCard.tsx` | One post: like, double-tap, save, comment |
| `src/Photo.tsx` | Bundled artwork, covered by an online photo |
| `src/screens/` | Explore, Create and Profile |
| `App.tsx` | Tabs, stories, shared state |
| `src/styles.ts`, `src/theme.ts` | Look and colours |

Login demo account: demo / demo123.

## REST API and delete
- `src/storage.ts`: on first launch, `fetchPosts` loads 4 test posts (filler Latin captions) from jsonplaceholder.typicode.com. This needs internet.
- Your own posts have a trash button that deletes them immediately.

## Limits
- Signup/login is a demo only: passwords are plain text on the device. Never use a real one.
- Photos are random ones from picsum.photos and need internet.
- Data stays on one device.
- No image upload or video yet.
- `src/auth.ts` and `src/AuthScreen.tsx` handle signup and login.

## Practice (do these yourself)
1. Add a delete button for your own posts.
2. Show each post's comment count.
3. Add pull-to-refresh.
4. Add image upload with `expo-image-picker`.
5. Load posts from a REST API using `fetch`.
