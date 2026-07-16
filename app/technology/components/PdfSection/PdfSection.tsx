import Text from "@/app/components/shared_components/Text/Text"
import "./styles.css"
import Bottom from "@/app/components/shared_components/Bottom/Bottom"
import Link from "next/link"


const PdfSection = () => {



  return (
    <div className='pdf-section'>
        <Text  color="white"  extraClass="brochures-title" fontSize="L">Technology Brochures </Text>

        <div  className="moving_cards_containers">
            <div className="moving_card">
                <div className="title_container">
                    <Text  fontWeight="bold" extraClass="bg_yellow_opaque" color="yellow" fontSize="S" >01</Text>
                    <Text color="white" extraClass="benefit_title" fontSize="M">Synthetic Tatch</Text>
                </div>

                <a download href="/docs/Synthetic-Tatch.pdf" className="pdf-btn">Dowload PDF</a>
            </div>

            <div className="moving_card">
                <div className="title_container">
                    <Text color="yellow" fontWeight="bold" extraClass="bg_yellow_opaque"  fontSize="S" >02</Text>
                    <Text color="white"  extraClass="benefit_title" fontSize="M">Synthetic Bamboo</Text>
                </div>


              <a download href="/docs/Synthetic-Palm.pdf"  className="pdf-btn">Dowload PDF</a>
            </div>

             <div className="moving_card">
                <div className="title_container">
                    <Text color="yellow"  fontWeight="bold" extraClass="bg_yellow_opaque" fontSize="S" >03</Text>
                    <Text color="white"  extraClass="benefit_title" fontSize="M">Instalation Guide</Text>
                </div>
               <a  download href="/docs/Installation-Manual.pdf" className="pdf-btn">Dowload PDF</a>
            </div>
        </div>

    </div>
  )
}

export default PdfSection