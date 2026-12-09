export default function Message(props) {
  const isMine = props.message.autor === 'YO'

  return (
    <article className={isMine ? 'message message-mine' : 'message message-theirs'}>
      <p>{props.message.contenido}</p>
      <small>{props.message.fecha} · {props.message.estado}</small>
    </article>
  )
}
