import React, { useState } from 'react'
import jsPDF from 'jspdf'

export default function QCPanel() {
  const [kv, setKv] = useState('')
  const [ma, setMa] = useState('')
  const [result, setResult] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [history, setHistory] = useState(null)
  const endpoint = '/api/qc'

  function change(set, value) {
    set(value)
    setResult('')
    setMessage('')
  }
  function evaluate(event) {
    event.preventDefault()
    setResult(kv >= 40 && kv <= 120 && ma >= 50 && ma <= 500 ? 'PASS' : 'FAIL')
    setMessage('')
  }
  async function request(save) {
    setBusy(true)
    setMessage('')
    try {
      const response = await fetch(endpoint,save ? {
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({kv:Number(kv),ma:Number(ma)})
      } : {})
      if (!response.ok) throw Error()
      const data = await response.json()
      if (save && data.success) {
        setMessage('Saved to the local log.')
        setHistory(null)
      } else if (!save && Array.isArray(data)) setHistory(data.slice(-25).reverse())
      else throw Error()
    } catch {
      setMessage('Request failed. Check the local API before retrying.')
    } finally { setBusy(false) }
  }
  function exportPDF() {
    const pdf = new jsPDF()
    pdf.text(['MOVIX | Teaching simulation','Fictional measurements only',
      'Voltage: '+kv+' kV','Current: '+ma+' mA','Demo result: '+result],15,20)
    pdf.save('movix-demo.pdf')
  }
  return <section>
    <form onSubmit={evaluate}>
      <h2>Exposure settings</h2>
      <p>Example limits of 40–120 kV and 50–500 mA. For fictional measurements only.</p>
      <fieldset disabled={busy}>
        <label>Voltage (kV)<input type="number" min="0.01" step="0.01" required value={kv} onChange={e=>change(setKv,e.target.value)}/></label>
        <label>Current (mA)<input type="number" min="0.01" step="0.01" required value={ma} onChange={e=>change(setMa,e.target.value)}/></label>
      </fieldset>
      <button disabled={busy}>Evaluate</button>
    </form>
    {result && <div><h2>Demo result · {result}</h2>
      <button disabled={busy} onClick={()=>request(true)}>Save locally</button>
      <button onClick={exportPDF}>Export PDF</button></div>}
    <p role="status">{message}</p>
    <button disabled={busy} onClick={()=>request(false)}>Load recent records</button>
    {history && <section><h2>Recent measurements</h2>
      {!history.length && <p>No saved records.</p>}
      {history.map((r,i)=><p key={i}>{new Date(r.timestamp).toLocaleString()} · {r.kv} kV · {r.ma} mA · {r.result}</p>)}
    </section>}
  </section>
}
