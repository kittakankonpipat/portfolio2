import React from 'react'
import Cart from './Cards'
import bg from './assets/bg.jpg' // แก้พาธตามไฟล์จริง

const App = () => {
  return (
    <>
      <div
        style={{
          position: 'relative',
          minHeight: '100vh',
          width: '100%',
          backgroundImage: `url(${bg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* overlay ไล่เฉดเพื่อเพิ่มคอนทราสต์ด้านบน */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom, rgba(0,0,0,.55), rgba(0,0,0,.25) 40%, rgba(0,0,0,0) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* หัวข้อแบบ glassmorphism ตรงกลาง */}
        <header
          style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            padding: '24px 16px 12px',
          }}
        >
          <div
            style={{
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              background: 'rgba(255,255,255,0.5)',
              border: '1px solid rgba(255,255,255,0.4)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
              borderRadius: 16,
              padding: '10px 24px',
            }}
          >
            <h1
              style={{
                margin: 0,
                textAlign: 'center',
                fontWeight: 700,
                letterSpacing: 0.5,
                textShadow: '0 2px 6px rgba(0,0,0,0.3)',
              }}
            >
              ประวัติส่วนตัว
            </h1>
          </div>
        </header>

        {/* เนื้อหา */}
        <main style={{ position: 'relative', padding: '16px 24px 32px' }}>
          <Cart />
        </main>
      </div>
    </>
  )
}

export default App
