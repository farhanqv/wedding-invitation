import React from 'react'

const Sidebar = () => {
  return (
    <aside className="hidden lg:block w-44 text-white bg-black h-screen p-4 fixed">
      <h2 className="font-bold text-xl mb-4">Sidebar Logo</h2>
      <ul className="space-y-2">
        <li><a href="#">Home</a></li>
        <li><a href="#">Invitations</a></li>
        <li><a href="#">Transactions</a></li>
        <li><a href="#">Customer Service</a></li>
      </ul>
    </aside>
  )
}

export default Sidebar