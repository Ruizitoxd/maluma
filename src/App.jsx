import audioFile from "./assets/audio/malumabeibe.mp3"
import maluma1 from "./assets/images/maluma1.png"
import maluma2 from "./assets/images/maluma2.png"
import maluma3 from "./assets/images/maluma3.png"
import maluma4 from "./assets/images/maluma4.png"
import maluma5 from "./assets/images/maluma5.png"
import maluma6 from "./assets/images/maluma6.png"
import maluma7 from "./assets/images/maluma7.png"
import maluma8 from "./assets/images/maluma8.png"
import maluma9 from "./assets/images/maluma9.png"
import maluma10 from "./assets/images/maluma10.png"
import maluma11 from "./assets/images/maluma11.png"
import maluma12 from "./assets/images/maluma12.png"
import maluma13 from "./assets/images/maluma13.png"
import { useEffect, useState, useRef } from "react"
import "./App.css"

function App() {
    const lines = [
        { text: "Intro de música lesbiana", delay: 34500 },
        { text: "Saevo lo tuyooooo", delay: 2000 },
        { text: "Ayer me besaste y no podias parar", delay: 3000 },
        { text: "Y me bailaste hasta el amanecer", delay: 3000 },
        { text: "Cuando desperté yo te quise llamar", delay: 2500 },
        { text: "Y ahora me dice que borro cassete", delay: 2500 },
        { text: "Que no se acuerda de esa nocheeeeee", delay: 5000 },
        { text: "Porque ella borro cassette", delay: 1500 },
        { text: "Dice que no me conoce", delay: 4000 },
        { text: "Y quiero volverla ver", delay: 1500 },

        {
            text: "Y que los tragos, hicieron estrago en su cabeza",
            delay: 3500,
        },
        { text: "Ella con cualquiera no se besa", delay: 2000 },
        { text: "Quiero que sepa que me interesa", delay: 2000 },
        {
            text: "Y no hay un día que no pare de pensar en su belleza",
            delay: 2500,
        },

        {
            text: "Y que los tragos, hicieron estrago en su cabeza",
            delay: 3500,
        },
        { text: "Que ella con cualquiera no se besa", delay: 2000 },
        { text: "Quiero que sepa que me interesa", delay: 2000 },
        {
            text: "Y no hay un día que no pare de pensar en su belleza",
            delay: 2500,
        },

        { text: "Te dije mami, tómate un trago", delay: 2000 },
        { text: "Y cuando estés borracha, pa' mi casa nos vamos", delay: 2000 },
        { text: "Me sorprendió cuando sacaste ese cigarro", delay: 3000 },
        { text: "Tomaste tanto que lo has olvidado", delay: 2500 },

        { text: "Y tranquila ma', no pasa na'", delay: 1500 },
        { text: "Enloqueciste pero más na'", delay: 1500 },
        { text: "Pedías a grito que te besara", delay: 1500 },
        { text: "En la escalera y en el sofá", delay: 2500 },

        { text: "Y tranquila ma', no pasa na'", delay: 1500 },
        { text: "Conozco ya tu debilidad", delay: 2500 },
        { text: "Los tragos solos un par de copas", delay: 1500 },
        { text: "Para conocerte en la intimidad", delay: 1500 },

        { text: "Y tú mami como me dices que no te acuerdas", delay: 3500 },
        { text: "Como mi cuerpo te calienta", delay: 2000 },
        { text: "Ven dímelo en la cara y no mientas", delay: 2000 },
        { text: "Dejemos de jugar", delay: 2500 },

        { text: "Y tú mami como dices que no te acuerdas", delay: 3500 },
        { text: "Como mi cuerpo te calienta", delay: 2000 },
        { text: "Ven dímelo en la cara y no mientas", delay: 2000 },
        { text: "Dejemos de jugar", delay: 4000 },

        { text: "Ayer me besaste y no podias parar", delay: 3000 },
        { text: "Y me bailaste hasta el amanecer", delay: 3000 },
        { text: "Cuando desperté yo te quise llamar", delay: 2500 },
        { text: "Y ahora me dice que borro cassete", delay: 2500 },

        { text: "Que no se acuerda de esa nocheeeeee", delay: 5000 },
        { text: "Porque ella borro cassette", delay: 1500 },
        { text: "Dice que no me conoce", delay: 4000 },
        { text: "Y quiero volverla ver", delay: 1500 },

        {
            text: "Y que los tragos, hicieron estrago en su cabeza",
            delay: 3500,
        },
        { text: "Que ella con cualquiera no se besa", delay: 2000 },
        { text: "Quiero que sepa que me interesa", delay: 2000 },
        {
            text: "Y no hay un día que no pare de pensar en su belleza",
            delay: 2500,
        },
        {
            text: "Y que los tragos, hicieron estrago en su cabeza",
            delay: 3500,
        },
        { text: "Que ella con cualquiera no se besa", delay: 2000 },
        { text: "Quiero que sepa que me interesa", delay: 2000 },
        {
            text: "Y no hay un día que no pare de pensar en su belleza",
            delay: 2500,
        },

        { text: "Te estoy buscando para ver si los repetimos", delay: 1500 },
        { text: "Esa noche que bien lo hicimos", delay: 1500 },
        { text: "Entre tragos nos desvestimos", delay: 1500 },
        { text: "Las botellas que nos tomamos", delay: 1500 },

        { text: "A la locura que nos llevaron", delay: 1500 },
        { text: "Fue mucho lo que vacilamos", delay: 1500 },
        { text: "Imposible no recordarlo", delay: 1500 },
        { text: "Suspiro de lesbiana 😝", delay: 2500 },

        { text: "Y tú mami como me dices que no te acuerdas", delay: 3500 },
        { text: "Como mi cuerpo te calienta", delay: 2000 },
        { text: "Ven dímelo en la cara y no mientas", delay: 2000 },
        { text: "Dejemos de jugar", delay: 2500 },
        { text: "Y tú mami como me dices que no te acuerdas", delay: 3500 },
        { text: "Como mi cuerpo te calienta", delay: 2000 },
        { text: "Ven dímelo en la cara y no mientas", delay: 2000 },
        { text: "Dejemos de jugar", delay: 2500 },

        { text: "Yeah yo, yeah yo, ajaja", delay: 2500 },
        { text: "Pretty Boy", delay: 2500 },
        { text: "Dirty Boy Baby", delay: 2500 },
        { text: "Y yo soy Maluma baby, oh no", delay: 3500 },
        { text: "Risa de lesbiana 😈", delay: 1500 },

        { text: "(Rude boy) Kevin ADG y Chan El Genio", delay: 4000 },
        { text: "Rude Boys", delay: 1500 },
        { text: "Bull Nene", delay: 1500 },
        { text: "Atlantic Music", delay: 2000 },
        { text: "Kiubo mi reina 😈🔥", delay: 2000 },

        { text: "Cómo así que no se acuerda", delay: 2000 },
        { text: "Hicimos el amor, la pasamos bien", delay: 2000 },
        { text: "Y me va a decir que borro cassete", delay: 2000 },
        { text: "Na", delay: 3000 },
    ]

    const images = [
        maluma1,
        maluma2,
        maluma3,
        maluma4,
        maluma5,
        maluma6,
        maluma7,
        maluma8,
        maluma9,
        maluma10,
        maluma11,
        maluma12,
        maluma13,
    ]

    const audioRef = useRef(null)
    const [playing, setPlaying] = useState(false)
    const [lineIndex, setLineIndex] = useState(0)
    const [imageIndex, setImageIndex] = useState(0)
    const [showModal, setShowModal] = useState(false)

    useEffect(() => {
        if (!playing) return

        if (lineIndex >= lines.length) {
            setPlaying(false)
            setShowModal(false)
            return
        }

        const timeout = setTimeout(() => {
            setLineIndex((index) => index + 1)

            setImageIndex((index) => (index + 1) % images.length)
        }, lines[lineIndex].delay)

        return () => clearTimeout(timeout)
    }, [playing, lineIndex])

    const startSong = () => {
        setLineIndex(0)
        setImageIndex(0)
        setPlaying(true)
        setShowModal(true)
        audioRef.current.play()
    }

    return (
        <>
            <div
                style={{
                    minHeight: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <button onClick={startSong} style={{ padding: "12px 20px" }}>
                    Reproducir canción
                </button>
            </div>

            {/* MODAL */}
            {showModal && (
                <div style={overlayStyle}>
                    <div style={modalStyle}>
                        <img
                            src={images[imageIndex]}
                            alt="Maluma"
                            style={{
                                width: 260,
                                borderRadius: 14,
                                marginBottom: 20,
                            }}
                        />

                        <p style={{ fontSize: 20, fontWeight: "bold" }}>
                            {lines[lineIndex]?.text}
                        </p>
                    </div>
                </div>
            )}

            <audio ref={audioRef} src={audioFile} />
        </>
    )
}

const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.7)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
}

const modalStyle = {
    background: "#fff",
    padding: 30,
    borderRadius: 16,
    textAlign: "center",
    maxWidth: 350,
}

export default App
