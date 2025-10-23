import { memo, useMemo } from 'react'
import "./Navbar.css"

const Navbar=({productData})=>{
  
  const filterPro= useMemo(()=>{
    console.log("product render bo'ldi");
    return productData.filter(item=>item.price>9)
  }, [productData])

  
  return(
    <div className='cards-wr'>
    {
      filterPro.map((item,index)=>{
        return(
          <div key={index} className='card'>
            <img src={item.thumbnail} alt="" />
            <h2>{item.title}</h2>
            <mark className='price'>{item.price}</mark>
          </div>
        )
      })
    }
   
    </div>
  )
}

export default memo(Navbar)