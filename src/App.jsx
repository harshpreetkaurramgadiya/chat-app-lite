import { useState } from 'react'
import { useRef,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const users = [
    { id: 1, name: "Rahul" },
    { id: 2, name: "Priya" },
    { id: 3, name: "Aman" }
  ];
  const [selectedUser, setSelectedUser] = useState(null);
  const [newMessage, setNewMessage] = useState("");

  const [messages, setMessage] = useState({1:[
    { text: "Hello", sender: "me" },
    { text: "Hi", sender: "other" }
  ],
2:[],
3:[]
});

   const handleSend=()=>{
                if(!newMessage.trim()) return;

                const newMessageObject={
                  text:newMessage,
                  sender:"me"
                };
                setMessage({...messages,[selectedUser.id]:[...(messages[selectedUser.id] || []),
                newMessageObject]
   });
                setNewMessage("");

                setTimeout(()=>{
                  const replyMessage={
                    text:'Ok',
                    sender:"other"
                  };
                  setMessage(prev=>({
                    ...prev,[selectedUser.id]:[...(prev[selectedUser.id] || []),
                replyMessage
              ]
                  }));
                },1000);
              };
  const bottomRef=useRef(null);
    useEffect(()=>{
                  bottomRef.current?.scrollIntoView({behavior:"smooth"});
                },[messages]);
  
  return (
    <div className='h-screen flex'>

      {/* SIDEBAR */}
      <div className='w-64 h-screen bg-gray-800 text-white p-4'>
        <h1 className='text-xl font-bold mb-4'>Chat App</h1>

        <p className='font-semibold'>Users</p>
        <div className='space-y-2'>{users.map((user) => (
          <div key={user.id}
            onClick={() => setSelectedUser(user)}
            className={`p-2 hover:bg-gray-700 rounded cursor-pointer ${selectedUser?.id === user.id
                ? "bg-gray-700"
                : "hover:bg-gray-700"}`
            }
          >{user.name}</div>
        ))}
        </div>
      </div>

      {/* CHAT WINDOW */}
      <div className='flex-1 h-screen bg-gray-100 flex flex-col p-4'>
        {selectedUser ? (
        
          <div className='flex-1 overflow-y-auto flex flex-col gap-2 max-w-md'>
            {messages[selectedUser.id]?.map((message, index) => (
              <div key={index}
                className={`p-2 rounded max-w-xs ${message.sender === "me" ?
                    "self-end bg-green-300"
                    : "self-start bg-gray-300"
                  }`
                }
              >
                {message.text}
                <div ref={bottomRef}></div>
              </div>
            ))}

            <div className='flex gap-2 mt-2 max-w-md'>
             
              <input
                type="text"
                placeholder='Type a message....'
                className='flex-1 p-2 border rounded'
                value={newMessage}
                onChange={(e)=>setNewMessage(e.target.value)}
                onKeyDown={(e)=>{
                  if(e.key === "Enter"){
                    handleSend();
                  }
                }}
              />
             
              <button className='bg-blue-500 text-white px-4 rounded'
             
               onClick={handleSend}
               
              >Send</button>
            </div>
          </div>

        ) : (
          <p>Select a user</p>
        )}
      </div>
    </div>
  );
}

export default App;