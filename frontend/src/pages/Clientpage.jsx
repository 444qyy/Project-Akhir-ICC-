import { ClientProvider } from "../context/ModalContext"
import Tablelist  from "../components/Tablelist"
import ModalForm from "../components/ModalForm"



const Clientpage = () => {
  return (

      <ClientProvider>
      <ModalForm/>
      <Tablelist/>
      </ClientProvider>  
  );
};

export default Clientpage;