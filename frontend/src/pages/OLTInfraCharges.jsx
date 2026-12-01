import React from 'react'
import OLTWiseInfraCharges from '../components/OLTWiseInfraCharges'
import OLTForm from '../components/OLTForm'
import InfraChargesForm from '../components/InfraChargesForm'
import OLTList from '../components/OLTList'
import { Outlet, NavLink } from 'react-router-dom'


const OLTInfraCharges = () => {
  return (
    <>
      <div>
        <ul className="my-2 flex flex-wrap items-center justify-evenly gap-2 rounded-md border-2 border-red-300 p-2">
          <li className="cursor-pointer rounded px-3 py-1.5 hover:bg-gray-200">
            <NavLink 
            end
            className={({ isActive }) =>
              `block whitespace-nowrap rounded px-3 py-1.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-200 text-blue-950'
                  : 'text-gray-700 hover:bg-gray-200'
              }`
            }
            to="OLTs">OLT List</NavLink>
          </li>
          <li className="cursor-pointer rounded px-3 py-1.5 hover:bg-gray-200">
            <NavLink 
            end
            className={({ isActive }) =>
              `block whitespace-nowrap rounded px-3 py-1.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-200 text-blue-950'
                  : 'text-gray-700 hover:bg-gray-200'
              }`
            }
            to="addOlt">Add new OLT</NavLink>
          </li>
          <li className="cursor-pointer rounded px-3 py-1.5 hover:bg-gray-200">
            <NavLink 
            end
            className={({ isActive }) =>
              `block whitespace-nowrap rounded px-3 py-1.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-200 text-blue-950'
                  : 'text-gray-700 hover:bg-gray-200'
              }`
            }
            to="">OLT Wise Infra Charges</NavLink>
          </li>
          <li className="cursor-pointer rounded px-3 py-1.5 hover:bg-gray-200">
            <NavLink 
            end
            className={({ isActive }) =>
              `block whitespace-nowrap rounded px-3 py-1.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-200 text-blue-950'
                  : 'text-gray-700 hover:bg-gray-200'
              }`
            }
            to="addOLTinfrarecord">Add OLT Infra Charges record</NavLink>
          </li>
        </ul>
      </div>
      <div>
        <Outlet/>
      </div>
    </>
  )
}

export default OLTInfraCharges