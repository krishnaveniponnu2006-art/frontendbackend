import React from 'react'
import { useForm } from 'react-hook-form'



const AddProduct = () => {
   const{register,handleSubmit,reset} =useForm()
   const onSubmit =(data) =>{
    console.log(data)
    alert('product added!')
    reset()
  }
  return (
    <div className= 'flex justify-center min-h-screen bg-gray-100'>
    <form className='bg-white p-6 rounded-1g shadow-md w-96 space-y-4'onSubmit={handleSubmit(onSubmit)} > 
    <h2 className='text-x1 font-semibold text-center'>Add Products</h2>
   <input
   placeholder='enter product name'    
   className='w-full border p-2 rounded'
    {...register("name")}
    />
    <input
     placeholder='enter product price'    
   className='w-full border p-2 rounded'
    {...register("price")}
    />
     <input
      placeholder='enter product image'    
className='w-full border p-2 rounded'
    {...register("image")}
    />
     <textarea 
     placeholder='enter product describtion'    
className='w-full border p-2 rounded h-24'
    {...register("describtion")}
    />
    
    <button className='w-full bg-indigo-600
    hover:bg-indigo-700 text-white py-2 rounded'>Add Product</button>
    </form>
    </div>
  )
}

export default AddProduct 