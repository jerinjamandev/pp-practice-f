import React from 'react';
import {
useQuery,
} from '@tanstack/react-query'
import axiosinstance from './hook/useaxios';


const btns=[
  "All",
  "Main Dishes",
  "Breakfast",
  "Desserts",
  "Drinks"
]




const App = () => {
const{erro,data=[],isLoading,isError}=useQuery({
    queryKey:['food'],
    queryFn:async () => {
      const res= await axiosinstance.get('/foodmenu')
      return res.data
    }
  })

  console.log(data);

  const handlepayment=async(food)=>{

    const result=await axiosinstance.post('/my-payment',food)

    window.location.href=result.data.url
    


  }

  
  return (

    <div>
      <h2 className='text-center mt-4 font-bold text-5xl'>Menu bar</h2>
      <div className='flex justify-center items-center gap-3 my-10'>
      {btns.map(btn=>(
        <button className='btn bg-amber-50 text-black'>{btn}</button>
      ))}
      </div>
    <div className='grid grid-cols-3 gap-4 my-16 mx-auto w-[90%]'>

      {data?.map(food=>(
         <div className="card bg-base-100 shadow-sm">
          <figure>
            <img className='h-[200px]'
              src={food.img}
              alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{food.title}</h2>
          <p>{food.description}</p>
          <p>${food.price}</p>
            <div className="card-actions justify-end">
              <button onClick={()=>handlepayment(food)} className="btn btn-primary">Buy Now</button>
            </div>
          </div>
        </div>
      ))}
       
      </div>
    </div>
  );
};

export default App;