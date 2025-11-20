import React, { useState } from 'react';
import jsPDF from 'jspdf';


export default function QCPanel() {
const [kv, setKv] = useState('');
const [ma, setMa] = useState('');
const [result, setResult] = useState(null);


const evaluateQC = () => {
if (!kv || !ma) return;
const ok = kv >= 40 && kv <= 120 && ma >= 50 && ma <= 500;
setResult(ok ? 'PASS' : 'FAIL');
};


const saveRecord = async () => {
await fetch('http://localhost:5000/api/qc', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ kv, ma, result, timestamp: Date.now() })
});
alert('Saved to backend');
};


const exportPDF = () => {
const pdf = new jsPDF();
pdf.text(`MOVIX QC Report`, 10, 10);
pdf.text(`kV: ${kv}`, 10, 20);
pdf.text(`mA: ${ma}`, 10, 30);
pdf.text(`Result: ${result}`, 10, 40);
pdf.save('qc_report.pdf');
};


return (
<div className="qc-card">
<h3>Quality Control Test</h3>


<label>kV Input</label>
<input value={kv} onChange={e => setKv(e.target.value)} />


<label>mA Input</label>
<input value={ma} onChange={e => setMa(e.target.value)} />


<button onClick={evaluateQC}>Evaluate</button>


{result && (
<div className={`qc-result ${result}`}>{result}</div>
)}


<button onClick={saveRecord}>Save to Backend</button>
<button onClick={exportPDF}>Export PDF</button>
</div>
);
}