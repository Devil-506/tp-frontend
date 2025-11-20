import React from 'react';
import QCPanel from './components/QCPanel.jsx';
import NavBar from './components/NavBar.jsx';


export default function App() {
return (
<div className="app-container">
<NavBar />
<div className="content">
<QCPanel />
</div>
</div>
);
}