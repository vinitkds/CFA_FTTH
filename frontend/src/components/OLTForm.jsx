import React, { useState } from 'react';
import {Formik, useFormik} from 'formik'
import { OLTFormSchema } from '../schemas';
import {useDispatch} from 'react-redux'
import {addOLT} from '../features/OLTSlice'

const initialValues ={
    OLT_IP: '',
    OA_Name: '',
    dateOfInstallation: '',
    franchisee_Name: '',
    located_at: 'BSNL premises',
    REM_ID: '',
}

const OLTForm = () => {
  const dispatch = useDispatch()
  // const [formData, setFormData] = useState({
  //   OLT_IP: '',
  //   OA_Name: '',
  //   dateOfInstallation: '',
  //   franchisee_Name: '',
  //   located_at: 'BSNL premises',
  //   REM_ID: '',
  // });

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setFormData((prev) => ({
  //     ...prev,
  //     [name]: value,
  //   }));
  // };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log('Form submitted:', formData);
  // };

  // const Formik = useFormik({
  const {values, errors, touched, handleBlur,handleChange, handleSubmit} = useFormik({
    initialValues,
    validationSchema: OLTFormSchema,
    onSubmit : async (values, action) =>{
      console.log("🚀 ~ OLTForm ~ values:", values);  
      try {
        await dispatch(addOLT(values)).unwrap();  //.unwrap() It turns a rejected Redux action back into a standard rejected Promise so catch (error) can handle failed saves without clearing your Formik inputs.

        // Only resets the form after a successful save
        action.resetForm();
      } catch (error) {
         console.error("Failed to save OLT:", error);
      }
    },
  });

  // console.log("🚀 ~ :45 ~ OLTForm ~ errors:", errors)


  return (
    <>
      <div>
        <h1>Add New OLT</h1>

        <form onSubmit={handleSubmit} >
          <div>
            <label htmlFor="OLT_IP">OLT IP</label>
            <input
              autoComplete='off'
              id="OLT_IP"
              type="text"
              name="OLT_IP"
              placeholder='Enter a valid OLT_IP'
              // value={formData.OLT_IP}
              // onChange={handleChange}
              // value={Formik.values.OLT_IP}
              value={values.OLT_IP}
              onChange={handleChange}
              onBlur={handleBlur}
              required
            />
            <p className='text-red-400'>{errors.OLT_IP && touched.OLT_IP?  errors.OLT_IP: null}</p>
          </div>

          <div>
            <label htmlFor="OA_Name">OA Name</label>
            <input
              id="OA_Name"
              type="text"
              name="OA_Name"
              placeholder='Enter 3 char OA code'
              // value={formData.OA_Name}
              // onChange={handleChange}
              value={values.OA_Name}
              onChange={handleChange}
              onBlur={handleBlur}
              maxLength={3}
              required
            />
            <p className='text-red-400'>{errors.OA_Name && touched.OA_Name? errors.OA_Name: null}</p>
          </div>

          <div>
            <label htmlFor="dateOfInstallation">Date of Installation</label>
            <input
              id="dateOfInstallation"
              type="date"
              name="dateOfInstallation"
              // value={formData.dateOfInstallation}
              // onChange={handleChange}
              value={values.dateOfInstallation}
              onChange={handleChange}
              onBlur={handleBlur}
              required
            />
            <p className='text-red-400'>{errors.dateOfInstallation && touched.dateOfInstallation? errors.dateOfInstallation : null}</p>
          </div>

          <div>
            <label htmlFor="franchisee_Name">Franchisee Name</label>
            <input
              id="franchisee_Name"
              type="text"
              name="franchisee_Name"
              placeholder='Enter a Franchisee name'
              // value={formData.franchisee_Name}
              // onChange={handleChange}
              value={values.franchisee_Name}
              onChange={handleChange}
              onBlur={handleBlur}
              maxLength={50}
              required
            />
            <p className='text-red-400'>{errors.franchisee_Name && touched.franchisee_Name? errors.franchisee_Name: null}</p>
          </div>

          <div>
            <label htmlFor="located_at">Located At</label>
            <select
              id="located_at"
              name="located_at"
              // value={formData.located_at}
              // onChange={handleChange}
              value={values.located_at}
              onChange={handleChange}
              onBlur={handleBlur}
            > 
              {/* <option value=""></option> */}
              <option value="BSNL premises">BSNL premises</option>
              <option value="Own premises">Own premises</option>
            </select>
            <p className='text-red-400'>{errors.located_at && touched.located_at ? errors.located_at : null}</p>
          </div>

          <div>
            <label htmlFor="REM_ID">REM ID</label>
            <input
              id="REM_ID"
              type="text"
              name="REM_ID"
              placeholder='Enter REM Contract ID'
              // value={formData.REM_ID}
              // onChange={handleChange}
              value={values.REM_ID}
              onChange={handleChange}
              onBlur={handleBlur}
              maxLength={30}
              required
            />
            <p className='text-red-400'>{errors.REM_ID && touched.REM_ID ? errors.REM_ID: null}</p>
          </div>

          <button type="submit">Save</button>
        </form>
      </div>
    </>
  );
};

export default OLTForm;