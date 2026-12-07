import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { getOLTList, addOLT, deleteOLT } from '../features/OLTSlice'
// import { setSelectedOLT } from '../features/OLTSlice'

const OLTList = () => {
  const {OLTs: OLTList , status: OLTListStatus, error:OLTListError} = useSelector(state => state.OLT)
  const dispatch = useDispatch();


  useEffect(()=>{
    dispatch(getOLTList())
  },[dispatch, OLTList.length])

  console.log("OLT List", OLTList)

  return (
    <>
      <div>OLTList</div>
        <div>
          <span className='px-2 font-bold bg-gray-200'>OLT_IP</span>
          <span className='px-2 font-bold bg-gray-200'>OA_Name</span>
          <span className='px-2 font-bold bg-gray-200'>dateOfInstallation</span>
          <span className='px-2 font-bold bg-gray-200'>franchisee_Name</span>
          <span className='px-2 font-bold bg-gray-200'>located_at</span>
          <span className='px-2 font-bold bg-gray-200'>REM_ID</span>
        </div>
      {
        OLTList?.map((OLT, index)=>(
          <div key={index} className='boder border-2 p-1 m-1'>
            <span className='px-2'>{OLT.OLT_IP}</span>
            <span className='px-2'>{OLT.OA_Name}</span>
            <span className='px-2'>{OLT.dateOfInstallation}</span>
            <span className='px-2'>{OLT.franchisee_Name}</span>
            <span className='px-2'>{OLT.located_at}</span>
            <span className='px-2'>{OLT.REM_ID}</span>
            <button 
              onClick={()=>dispatch(deleteOLT(OLT))} 
              className='bg-red-400 text-white font-bold px-5 py-0.5 rounded'>
              X
            </button>
            {/* <button 
              onClick={()=>dispatch(setSelectedOLT(OLT))} 
              className='bg-blue-400 text-white font-bold px-5 py-0.5 rounded'>
              Edit
            </button> */}
          </div>
        ))
      }
    </>
  )
}

export default OLTList