import React from 'react'

function TooltipButton({ position = 'bottom', colors = [' bg-red-700', 'bg-green-700 ', 'bg-blue-700'] }) {
    const positionClasses = {
        bottom: {
            tooltip: 'bottom-full left-1/2 transform -translate-x-1/2 mb-8',
            arrowTooltip:'left-1/2 transform -translate-x-1/2  -bottom-2 border-1'
      },
    }
  return (
      <div className='relative group'>
          <button className=' relative size-8 bg-white/25 border border-white rounded-full '>
        <div className={`hidden absolute  p-2 rounded-lg  bg-white/25 shadow-md group-hover:flex gap-3
              
                ${positionClasses[position].tooltip} `}>
          
          {
            colors.map((color, index) => (
              <div key={index} className={` size-6 border border-white rounded-full ${color}`}> </div>
            ))
                 }
                  {/* tooltip arrow */}
                  <div className={`absolute  w-0 h-0 border-l-8 border-l-transparent border-r-8 
                  border-r-transparent
                      border-t-8 border-t-white/35 ${positionClasses[position].arrowTooltip}`}/>
              </div>
          </button>

      </div>
  )
}

export default TooltipButton