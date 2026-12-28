import { useEffect, useMemo, useState } from "react";
import { Plus, Wallet, TrendingDown, ReceiptText, Download, Trash2, Pencil, Search, X } from "lucide-react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";

const API = "http://localhost:5000/api";
const categories = ["Food","Transport","Shopping","Bills","Health","Education","Entertainment","Other"];
const colors = ["#7c6cf2","#22b8a6","#f59e0b","#ef6b75","#4f9cf9","#a78bfa","#ec4899","#94a3b8"];
const today = new Date().toISOString().slice(0,10);
const money = n => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2}).format(Number(n)||0);

export default function App() {
  const [expenses,setExpenses] = useState([]);
  const [month,setMonth] = useState(today.slice(0,7));
  const [query,setQuery] = useState("");
  const [modal,setModal] = useState(false);
  const [editing,setEditing] = useState(null);
  const [error,setError] = useState("");
  const [form,setForm] = useState({title:"",amount:"",category:"Food",expense_date:today,note:""});

  async function load() {
    try {
      const r = await fetch(`${API}/expenses?month=${month}`);
      if (!r.ok) throw new Error("Could not load expenses");
      setExpenses(await r.json()); setError("");
    } catch { setError("Cannot connect to the API. Make sure the backend is running on port 5000."); }
  }
  useEffect(()=>{load()},[month]);

  const total = expenses.reduce((s,e)=>s+Number(e.amount),0);
  const average = expenses.length ? total/expenses.length : 0;
  const chart = useMemo(()=>categories.map((name,i)=>({name,value:expenses.filter(e=>e.category===name).reduce((s,e)=>s+Number(e.amount),0),color:colors[i]})).filter(x=>x.value>0),[expenses]);
  const filtered = expenses.filter(e => `${e.title} ${e.category} ${e.note}`.toLowerCase().includes(query.toLowerCase()));

  function openNew(){setEditing(null);setForm({title:"",amount:"",category:"Food",expense_date:today,note:""});setModal(true)}
  function openEdit(e){setEditing(e.id);setForm({title:e.title,amount:String(e.amount),category:e.category,expense_date:e.expense_date,note:e.note||""});setModal(true)}
  async function save(e){
    e.preventDefault(); setError("");
    try {
      const r=await fetch(`${API}/expenses${editing?`/${editing}`:""}`,{method:editing?"PUT":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
      const data= r.status===204 ? null : await r.json();
      if(!r.ok) throw new Error(data?.error||"Could not save expense");
      setModal(false); await load();
    } catch(err){setError(err.message)}
  }
  async function remove(id){
    if(!confirm("Delete this expense?")) return;
    const r=await fetch(`${API}/expenses/${id}`,{method:"DELETE"});
    if(r.ok) load(); else setError("Could not delete expense.");
  }

  return <main className="shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon"><Wallet size={21}/></span><span>Pennywise</span></div>
      <div className="side-label">WORKSPACE</div><div className="nav active"><ReceiptText size={18}/> Overview</div>
      <div className="side-note"><div className="dot"/> Local database connected through your API</div>
      <div className="side-bottom">PERSONAL FINANCE<br/><span>Track consciously. Spend wisely.</span></div>
    </aside>
    <section className="content">
      <header className="topbar"><div><div className="eyebrow">PERSONAL FINANCE</div><h1>Expense overview</h1><p className="muted">Understand where your money goes.</p></div><button className="primary" onClick={openNew}><Plus size={17}/> Add expense</button></header>
      {error && <div className="error">{error}</div>}
      <div className="toolbar"><label className="month-label">MONTH <input type="month" value={month} onChange={e=>setMonth(e.target.value)}/></label><button className="outline" onClick={()=>window.open(`${API}/export`,"_blank")}><Download size={16}/> Export CSV</button></div>
      <div className="stats">
        <Stat icon={<Wallet/>} label="Total spent" value={money(total)} tone="purple"/>
        <Stat icon={<ReceiptText/>} label="Transactions" value={expenses.length} tone="teal"/>
        <Stat icon={<TrendingDown/>} label="Average expense" value={money(average)} tone="orange"/>
      </div>
      <div className="panels">
        <section className="panel chart-panel"><div className="panel-head"><div><h2>Spending by category</h2><p className="muted">Your selected month's breakdown</p></div></div>
          {chart.length ? <div className="chart-wrap"><ResponsiveContainer width="100%" height={230}><PieChart><Pie data={chart} dataKey="value" nameKey="name" innerRadius={66} outerRadius={94} paddingAngle={3}>{chart.map((d,i)=><Cell key={d.name} fill={d.color}/>)}</Pie><Tooltip formatter={v=>money(v)}/></PieChart></ResponsiveContainer><div className="legend">{chart.map(d=><div className="legend-row" key={d.name}><span><i style={{background:d.color}}/>{d.name}</span><b>{money(d.value)}</b></div>)}</div></div> : <Empty text="No spending data for this month yet."/>}
        </section>
        <section className="panel tip"><div className="tip-icon">✦</div><h2>Small steps add up</h2><p>Record purchases as they happen. Reviewing your categories each month can help you spot patterns and make a realistic budget.</p><div className="tip-foot">A GOOD HABIT, ONE ENTRY AT A TIME</div></section>
      </div>
      <section className="panel transactions"><div className="transaction-head"><div><h2>Recent transactions</h2><p className="muted">Expenses recorded for {month}</p></div><label className="search"><Search size={16}/><input placeholder="Search expenses..." value={query} onChange={e=>setQuery(e.target.value)}/></label></div>
        {filtered.length ? <div className="table-scroll"><table><thead><tr><th>DESCRIPTION</th><th>CATEGORY</th><th>DATE</th><th>AMOUNT</th><th></th></tr></thead><tbody>{filtered.map(e=><tr key={e.id}><td><b>{e.title}</b>{e.note&&<small>{e.note}</small>}</td><td><span className="pill">{e.category}</span></td><td>{e.expense_date}</td><td className="amount">{money(e.amount)}</td><td><div className="actions"><button title="Edit" onClick={()=>openEdit(e)}><Pencil size={15}/></button><button title="Delete" onClick={()=>remove(e.id)}><Trash2 size={15}/></button></div></td></tr>)}</tbody></table></div> : <Empty text="No expenses found. Add your first expense to get started."/>}
      </section>
      <footer>Designed for mindful money management <span>•</span> Data stored locally in SQLite</footer>
    </section>
    {modal&&<div className="overlay" onMouseDown={e=>e.target===e.currentTarget&&setModal(false)}><form className="modal" onSubmit={save}><div className="modal-head"><div><div className="eyebrow">{editing?"UPDATE RECORD":"NEW RECORD"}</div><h2>{editing?"Edit expense":"Add an expense"}</h2></div><button type="button" className="close" onClick={()=>setModal(false)}><X/></button></div>
      <label>Description<input required maxLength="100" placeholder="e.g. Lunch with friends" value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/></label>
      <div className="form-grid"><label>Amount (₹)<input required type="number" min="0.01" step="0.01" placeholder="0.00" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/></label><label>Date<input required type="date" value={form.expense_date} onChange={e=>setForm({...form,expense_date:e.target.value})}/></label></div>
      <label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
      <label>Note (optional)<textarea rows="3" maxLength="250" placeholder="Add a note..." value={form.note} onChange={e=>setForm({...form,note:e.target.value})}/></label>
      <div className="modal-actions"><button type="button" className="outline" onClick={()=>setModal(false)}>Cancel</button><button className="primary" type="submit">{editing?"Save changes":"Save expense"}</button></div>
    </form></div>}
  </main>;
}
function Stat({icon,label,value,tone}){return <div className="stat"><div className={`stat-icon ${tone}`}>{icon}</div><div><p>{label}</p><strong>{value}</strong></div></div>}
function Empty({text}){return <div className="empty"><div>＋</div>{text}</div>}
