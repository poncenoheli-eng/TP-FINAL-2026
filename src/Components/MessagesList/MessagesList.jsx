import Message from '../Message/Message'

export default function MessagesList(props) {
  const messagesJSX = []

  for (let i = 0; i < props.messages.length; i++) {
    messagesJSX.push(<Message key={i} message={props.messages[i]} />)
  }

  return <div className="messages-list">{messagesJSX}</div>
}
