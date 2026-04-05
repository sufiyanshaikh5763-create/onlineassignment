import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'


const Transaction = () => {

const {transactions, activeRole, addTransaction, editTransaction, deleteTransaction} = useAppContext()

const [search, setSearch] = useState("")
const [category, setCategory] = useState("All")
const [type, setType] = useState("All")
const [sortby, setSortby] = useState("date-desc")

const [showModal, setShowModal] = useState(false)
const [editingTxn, setEditingTxn] = useState(null)

const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "",
    description: "",
})

const filteredTransactions = transactions.filter((t) => {
    const matchesSearch = t.description.toLowerCase().includes(search.toLowerCase())

    const matchesCategory = category === "All" || t.category === category

    const matchesType = type === "All" || t.type === type

    return matchesSearch && matchesCategory && matchesType
})

const sortedTransactions = [...filteredTransactions].sort((a,b) => {
      switch (sortby) {
    case "date-desc":
      return new Date(b.date) - new Date(a.date);

    case "date-asc":
      return new Date(a.date) - new Date(b.date);

    case "amount-desc":
      return b.amount - a.amount;

    case "amount-asc":
      return a.amount - b.amount;

    default:
      return 0;
  }
})

const handleEdit = (txn) => {
    setEditingTxn(txn)
    setForm(txn)
    setShowModal(true)
}

const handleSubmit = () => {
    if(!form.date || !form.amount || !form.category) {
        alert("Please fill all required fields")
        return
    }

    if(editingTxn){
        editTransaction(editingTxn.id, form)
    } else {
        addTransaction(form)
    }

    setShowModal(false)
    setEditingTxn(null)

    setForm({
       date: "",
       amount: "",
       category: "",
       type: "expenses",
       description: "",
    })
}
  return (
    <div className='p-6 text-white'>
        {/* <h1 className='text-xl font-semibold mb-6'>Transactions</h1> */}

        {activeRole === "admin" && (
            <button onClick={() => setShowModal(true)}
            className='bg-emerald-600 px-4 py-2 rounded-lg hover:bg-emerald-500 mb-2'
            >
               +Add
            </button>
        )}

        <div className='flex gap-4 mb-6'>
            <input 
                type="text" 
                placeholder="Search..." 
                value={search} 
                onChange={(e) => setSearch(e.target.value)} 
                className="bg-zinc-800 px-4 py-2 rounded w-full"
            />

            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className='bg-zinc-800 px-3 py-2 rounded'
                >
                   <option>All</option>
                   {[...new Set(transactions.map(t => t.category))].map(c => (
                    <option key ={c}>{c}</option>
                   ))}
            </select>

            <select 
                 value={type}
                 onChange={(e) => setType(e.target.value)}
                 className='bg-zinc-800 px-3 py-2 rounded'
                 >
                    <option>All</option>
                    <option>income</option>
                    <option>expenses</option>
            </select>

            <select 
                value={sortby}
                onChange={(e) => setSortby(e.target.value)}
                className='bg-zinc-800 px-3 py-2 rounded'
            >
                 <option value="date-desc">Newest</option>
                 <option value="date-asc">Oldest</option>
                 <option value="amount-desc">High Amount</option>
                 <option value="amount-asc">Low Amount</option>
            </select>
        </div>
            <div className='bg-zinc-900 rounded-xl overflow-hidden'>
                <table className='w-full'>
                    <thead className='text-zinc-400 border-b border-zinc-700'>
                        <tr>
                            <th className=' py-3 px-3 text-left'>Date</th>
                            <th className='text-left'>Description</th>
                            <th className='text-left'>category</th>
                            <th className='text-left'>Type</th>
                            <th className='text-right pr-4'>Amount</th>
                            {activeRole === "admin" && <th className='text-center'>Actions</th>}
                        </tr>
                    </thead>

                    <tbody>
                        {sortedTransactions.map((t) => (
                            <tr key={t.id}
                              className='border-b border-zinc-800'
                            > 
                              <td className='py-3 px-3'>
                                {new Date(t.date).toLocaleDateString()}
                              </td>
                                <td>{t.description}</td>
                                <td><span className='bg-zinc-700 px-2 py-1 rounded text-sm'>{t.category}</span></td>
                                <td>
                                    <span className={`px-2 py-1 rounded text-sm ${t.type === "income" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
                                       {t.type}
                                    </span>
                                </td>
                                <td className='text-right pr-4 font-medium'>
                                     ₹{t.amount.toLocaleString()}
                                </td>

                                {activeRole === "admin" && (
                                    <td className='text-center space-x-2'>
                                        <button
                                        onClick={() => handleEdit(t)}
                                        className='text-blue-400 hover:underline'
                                        >
                                          Edit
                                        </button>

                                        <button
                                        onClick={() => deleteTransaction(t.id)}
                                        className='text-red-400 hover:underline'
                                        >
                                          Delete
                                        </button>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
                
        </div>
        {showModal && (
            <div className='fixed inset-0 bg-black/60 flex items-center justify-center'>
                <div className='bg-zinc-900 p-6 rounded-xl w-96'>
                    <h2 className='text-lg mb-4'>
                        {editingTxn ? "Edit Transaction" : "Add Transaction"}
                    </h2>

                    <input 
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({...form, date:e.target.value})}
                    className='w-full mb-3 p-2 bg-zinc-800 rounded'
                    />
                    
                    <input
                    type="number"
                    placeholder='Amount'
                    value={form.amount}
                    onChange={(e) => setForm({...form, amount:Number(e.target.value)})}
                    className='w-full mb-3 p-2 bg-zinc-800 rounded'
                    />

                    <input
                    type="text"
                    placeholder='Category'
                    value={form.category}
                    onChange={(e) => setForm({...form, category:e.target.value})}
                    className='w-full mb-3 p-2 bg-zinc-800 rounded'
                    />

                    <select
                    value={form.type}
                    onChange={(e) => setForm({...form, type:e.target.value})}
                    className='w-full mb-3 p-2 bg-zinc-800 rounded'
                    >
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                    </select>

                    <input
                    type="text"
                    placeholder='Description'
                    value={form.description}
                    onChange={(e) => setForm({...form, description:e.target.value})}
                    className='w-full mb-3 p-2 bg-zinc-800 rounded'
                    />

                    <div className='flex-justify-end gap-4'>
                        <button onClick={() => setShowModal(false)}
                        className='bg-red-600 px-4 py-2 rounded mr-2'>Cancel</button>
                        <button onClick={handleSubmit}
                        className='bg-emerald-600 px-4 py-2 rounded'
                        >Save</button>
                    </div>
                </div>
            </div>
        )}
    </div>
  )
}

export default Transaction