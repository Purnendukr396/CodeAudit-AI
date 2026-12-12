# CodeAudit AI — local hackathon edition
Requires Node.js 22+ and internet. No Docker or Redis. Open this folder in VS Code, then in PowerShell:

    Copy-Item .env.example .env
    npm install

Edit .env in the project root. Obtain Gemini credentials at https://aistudio.google.com/apikey and Judge0 access at https://judge0.com/ (configure the endpoint and credentials for your provider). Then run:

    npm run dev

Open http://localhost:3000. One command starts both services. Stop with Ctrl+C. MongoDB Atlas is optional; blank MONGO_URL saves reports locally in api/reports. Never commit .env. Do not use Live Server.

Upload an image or PDF, review extracted questions, or paste text. Confirm authorisation and run all checks. For execution checks provide complete reference and independent/candidate programs (same language) under supporting materials; for editorial and coverage supply the actual editorial and test data. Bulk audits use question text only. Reports distinguish estimates, reviews, executed results and unverified checks. Company relevance requires a licensed dataset (optional api/interviews.json array of records with tags and source); no company data is bundled. Codeforces matches are tag-based, not calibrated predictions. Stress testing is bounded and failure minimisation is not implemented. AI cannot certify mathematical correctness. Sample extraction and generated test validity require review. Use only locally and outside live contests. Uploaded materials are sent to configured AI services; code and inputs to execution provider. No authentication. External service quotas and charges may apply.

Run npm test for basic unit tests. Full integration and browser tests require credentials and dependency installation.
