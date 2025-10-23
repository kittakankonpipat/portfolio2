import React from 'react'
import Cardsitem from './Cardsitem'
import img1 from './assets/img1.png'
import img2 from './assets/img2.png'
import img3 from './assets/img3.png'

const Cards = () => {
  return (
    <div>
        <Cardsitem
          information={`ชื่อนาม-สกุล : กฤตกานต์ กรพิพัฒน์
        ชื่อเล่น: ชิ
        อายุ : 21 ปี
        สิ่งที่ชอบ: ตกปลา`}
          price={`จังหวัด : นครปฐม 
        อำเภอ: นครชัยศรี
        บ้านเลขที่ : 37/4 หมู่3`}
          qty={`วิชาที่ชอบ : การเขียนโปรแกรม
        คณิตศาสตร์`}
        img1={img1} img1Style={{ top: 60, right: 30, width: 110,}}
        img2={img2} img2Style={{ top: 60, right: 30, width: 110,}}
        img3={img3} img3Style={{ top: 60, right: 30, width: 110,}}
        />
    </div>
  )
}

export default Cards
