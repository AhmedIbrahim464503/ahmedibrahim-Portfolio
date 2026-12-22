# Ahmed Ibrahim — AI Systems & LLMOps Monograph Portfolio

Personal engineering portfolio for **Ahmed Ibrahim** (*Junior AI Engineer @ DataQuartz • NUST SEECS '27*), featuring a 60fps cinema-graded motion-graphics engine, an interactive **vLLM & 1.58-Bit Ternary Quantization Oscilloscope**, a 5-pillar **LLM Models / Inference Engines / Agent Harnesses** matrix, interactive **System Architecture Blueprints**, a **`⌘K` Recruiter Command Palette**, and an **Auto-Synced Live Resume System**.

**Live Production URL**: https://ahmedibrahim-portfolio.vercel.app/

---

## Effortless Resume Updating (3 Ways)

1. **Drop Straight Into the Root Folder (Automatic Sync)**
   Simply place or overwrite `Ahmed_Ibrahim_Resume.pdf` in the root of this repository (`d:\projects\ahmedibrahim-Portfolio\Ahmed_Ibrahim_Resume.pdf`).
   Our Vite `sync-root-resume` plugin automatically copies it into `public/Ahmed_Ibrahim_Resume.pdf` whenever you run `npm run dev` or `npm run build`.

2. **One-Command PC Sync Script**
   From anywhere on Windows PowerShell:
   ```powershell
   .\scripts\sync-resume.ps1 "C:\path\to\your\updated_resume.pdf"
   ```

3. **Zero-Push Live Google Drive Sync on Vercel (Optional)**
   - Keep a single `Ahmed_Ibrahim_Resume.pdf` in Google Drive (shared as *"Anyone with the link → Viewer"*).
   - Set `VITE_GDRIVE_RESUME_ID=<your_google_drive_file_id>` (and/or `GDRIVE_RESUME_FILE_ID`) in your Vercel Environment Variables.
   - Whenever you overwrite the PDF via **Google Drive for Desktop** on your PC or *"Manage versions → Upload new version"* in Drive, `/api/resume` immediately streams the updated PDF to every visitor worldwide with **zero git commits and zero redeploys**.

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server (http://localhost:8080)
npm run dev

# Typecheck, lint & production build
npm run lint
npm run build
```

## Architecture & Tech Stack

- **Core**: React 18, TypeScript 5.8, Vite 5 (SWC)
- **Design & Motion**: Tailwind CSS, Framer Motion 12, Custom 60fps HTML5 Canvas Motion & Oscilloscope Engine, 35mm SVG Film-Grain Color Grading
- **Typography**: `Instrument Serif`, `Syne`, `Plus Jakarta Sans`, `JetBrains Mono`
- **Serverless**: Vercel Functions (`api/resume.js`) + Web3Forms Encrypted Dispatch
