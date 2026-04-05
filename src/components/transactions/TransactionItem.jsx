// import { ArrowUpRight, ArrowDownRight, Trash2 } from "lucide-react"

// const TransactionItem = ({ transaction, darkMode, deleteTransaction }) => {
//   const { title, amount, type, category, date, id } = transaction

//   return (
//     <div
//       className={`flex items-center justify-between p-4 rounded-xl border transition backdrop-blur-md ${
//         darkMode
//           ? "bg-white/5 border-white/10 hover:bg-white/10"
//           : "bg-white border-gray-200 hover:bg-gray-50"
//       }`}
//     >
//       {/* Left Section */}
//       <div className="flex items-center gap-3">

//         {/* Icon */}
//         <div
//           className={`w-10 h-10 flex items-center justify-center rounded-full ${
//             type === "income"
//               ? "bg-green-500/20 text-green-500"
//               : "bg-red-500/20 text-red-500"
//           }`}
//         >
//           {type === "income" ? (
//             <ArrowUpRight size={18} />
//           ) : (
//             <ArrowDownRight size={18} />
//           )}
//         </div>

//         {/* Info */}
//         <div>
//           <p
//             className={`text-sm font-semibold ${
//               darkMode ? "text-white" : "text-gray-900"
//             }`}
//           >
//             {title}
//           </p>
//           <p
//             className={`text-xs ${
//               darkMode ? "text-white/40" : "text-gray-500"
//             }`}
//           >
//             {category} • {new Date(date).toLocaleDateString()}
//           </p>
//         </div>
//       </div>

//       {/* Right Section */}
//       <div className="flex items-center gap-4">

//         {/* Amount */}
//         <p
//           className={`text-sm font-bold ${
//             type === "income"
//               ? "text-green-500"
//               : "text-red-500"
//           }`}
//         >
//           {type === "income" ? "+" : "-"}₹{amount}
//         </p>

//         {/* Delete */}
//         <button
//           onClick={() => deleteTransaction(id)}
//           className={`p-2 rounded-lg transition ${
//             darkMode
//               ? "text-white/40 hover:text-red-400 hover:bg-white/10"
//               : "text-gray-400 hover:text-red-500 hover:bg-gray-100"
//           }`}
//         >
//           <Trash2 size={16} />
//         </button>

//       </div>
//     </div>
//   )
// }

// export default TransactionItem