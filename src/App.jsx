import './App.css'

function App() {
  return (
    <div className="container">
      <header>
        <h1>Haii , Saya Avrell  </h1>
        <p>allowww allowww</p>
      </header>

      <main> 
        <section className="card">
          <div className='about-content'>
            <img src="ft avrl.jpg" alt="yaya" className='card-img'/>
            <div className='text'>
              <h2>About Me</h2>
              <p>
                HI! Perkenalkan nama saya ayu avrellia bisa dipanggil avrel , saya masih berumur 16 tahun , saya suka banyak hal seperti suka matcha , suka warna pink dan banyak lagi
              </p>
            </div>
          </div>
        </section>

        <section className="card">
          <h2>My Hobby</h2>
          <ul>
            <li>Berenang</li>
            <li>Memasak</li>
            <li>Menyanyi</li>
            <li>Badminton</li>
          </ul>
        </section>
      </main>

      <footer>
        <p>© 2025 My Portfolio. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App