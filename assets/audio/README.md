# `assets/audio/` — Built-in MP3 Audio Folder

Put your `.mp3` files in this folder so they are uploaded to GitHub and load automatically for every player (no manual upload needed in the Admin Panel).

## How to add MP3 files on GitHub
1. Open this folder (`assets/audio/`) in your GitHub repository.
2. Click **Add file → Upload files** and drag your `.mp3` files (e.g., `win1.mp3`, `win2.mp3`, `win3.mp3`).
3. Click **Commit changes**.
4. Open `assets/audio/tracks.js` on GitHub, click the pencil icon (**Edit**), and list your filenames inside `window.BUILTIN_MP3_TRACKS`:
   ```js
   window.BUILTIN_MP3_TRACKS = [
     "win1.mp3",
     "win2.mp3",
     "win3.mp3",
   ];
   ```
5. Click **Commit changes**. Done! Every time someone finishes **60-Second Mode**, the game will shuffle through these `.mp3` tracks without repeating the same one twice in a row.
