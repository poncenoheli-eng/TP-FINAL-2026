import { useParams } from 'react-router'
import detalleEnProceso from '../../assets/en-construccion.png'
import './WorkInProgressScreen.css'

export default function WorkInProgressScreen() {
  const parametros_url = useParams()
  let nombre_seccion = 'Esta sección'

  if (parametros_url.feature_id === 'llamadas') nombre_seccion = 'Llamadas'
  else if (parametros_url.feature_id === 'estados') nombre_seccion = 'Estados'
  else if (parametros_url.feature_id === 'mensajes') nombre_seccion = 'Mensajes'
  else if (parametros_url.feature_id === 'comunidades') nombre_seccion = 'Comunidades'
  else if (parametros_url.feature_id === 'ia') nombre_seccion = 'Asistente'
  else if (parametros_url.feature_id === 'archivos') nombre_seccion = 'Archivos'
  else if (parametros_url.feature_id === 'perfil') nombre_seccion = 'Perfil'

  return (
    <section className='seccion-en-proceso' aria-label={nombre_seccion}>
      <img src={detalleEnProceso} alt='Flavia Ponce está trabajando en los detalles y manda muchas bendiciones' />
    </section>
  )
}
