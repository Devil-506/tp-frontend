# MOVIX · Exposure settings simulator

Run `npm ci` and `npm run dev` on Node.js 22 to try the example limits and export a practice PDF. Start the [local API](https://github.com/Devil-506/tp-backend) on port 5000 for saving and history. Vite forwards requests to the API. Run `npm run build` for static files.

Try 70 kV and 100 mA, then change the voltage to 121 kV. Changing an input invalidates the old result. These arbitrary training ranges cannot be used for clinical decisions or equipment certification. Use synthetic inputs only.
