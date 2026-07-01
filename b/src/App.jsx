 
import "./index.css"
import { useState } from 'react';

function App() {
    const [dataList, setDataList] = useState([]);
  const [showAlert, setShowAlert] = useState(true);
  const handleAddData = () => {
    setDataList([...dataList, `New Item ${dataList.length + 1}`]);
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(true);
    }, 5173);
  };
  const initialItems = [
    'Arto Hellas 040123456',
    'Ada Lovelace 39445323523',
    'Dan Abramov 12-43-234345',
    'Mary Poppendieck 39-23-6423122',
    'Arto Hellas 040123456',
    'Ada Lovelace 39445323523',
    'Dan Abramov 1243234345',
    'Mary Poppendieck 39236423122'
  ];

  const [list, setList] = useState(initialItems);
  const [searchQuery, setSearchQuery] = useState('');
  const [inputName, setInputName] = useState('');
  const [inputNumber, setInputNumber] = useState('');
  const [items, setItems] = useState([
     'Arto Hellas 040123456',
    'Ada Lovelace 39445323523',
    'Dan Abramov 12-43-234345',
    'Mary Poppendieck 39-23-6423122',
    'Arto Hellas 040123456',
    'Ada Lovelace 39445323523',
    'Dan Abramov 1243234345',
    'Mary Poppendieck 39236423122'
  ]);
  
  // States for the rename functionality
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  // 1. DELETE FUNCTION
  const handleDelete = (id) => {
    const updatedItems = items.filter(item => item.id !== id);
    setItems(updatedItems);
  };

  // 2. RENAME FUNCTIONS
  const handleEditClick = (id, currentText) => {
    setEditId(id);
    setEditText(currentText);
  };

  const handleSaveRename = (id) => {
    const updatedItems = items.map(item => {
      if (item.id === id) {
        return { ...item, text: editText };
      }
      return item;
    });
    setItems(updatedItems);
    setEditId(null); // Exit edit mode
  };
  const filteredItems = list.filter((item) =>
    item.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddToList = () => {
    const name = inputName.trim();
    const number = inputNumber.trim();
    if (name === '' || number === '') return;

    setList((prevList) => [...prevList, `${name} ${number}`]);
    setInputName('');
    setInputNumber('');
  };
  return (
    <div>
         <h1>PhoneBook</h1>
      <p>Filter shown with</p>
      <input
        type="text"
        placeholder="Type to search..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{ padding: '8px', width: '250px', marginBottom: '15px' }}
      />

      <h2>My Saved Numbers</h2>
      <ul>
                {filteredItems.length > 0 ? (
          filteredItems.map((item, index) => <li key={index}>{item}</li>)
        ) : (
          <p>No results found</p>
        )}
        {items.map(filteredItems => (
          <li key={filteredItems.id}>
            {editId === filteredItems.id ? (
        
              <>
                <input 
                  type="text" 
                  value={editText} 
                  onChange={(e) => setEditText(e.target.value)} 
                />
                <button onClick={() => handleSaveRename(filteredItems.id)}>Save</button>
              </>
            ) : (
              // DISPLAY MODE: Item text, Rename and Delete buttons
              <>
                <span>{filteredItems.text}</span>
                <button onClick={() => handleEditClick(filteredItems.id, filteredItems.text)}>
                  Rename
                </button>
                <button onClick={() => handleDelete(filteredItems.id)}>
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>

      <h2>Add new</h2>
      <input
        type="text"
        placeholder="Name"
        value={inputName}
        onChange={(e) => setInputName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Number"
        value={inputNumber}
        onChange={(e) => setInputNumber(e.target.value)}
      />

      <button onClick={handleAddToList}>Save</button>
        <h1><b>Api Persons</b></h1>
        
        <p>
      "id": "1", <br />
      "name": "Arto Hellas", <br />
      "number": "040-123456" <br />
  <br />
      "id": "2", <br />
      "name": "Ada Lovelace", <br />
      "number": "39-44-5323523" <br />
   <br />
      "id": "3", <br />
      "name": "Dan Abramov",  <br />
      "number": "12-43-234345"<br />
   <br />
      "id": "4", <br />
      "name": "Mary Poppendieck", <br />
      "number": "39-23-6423122" <br />
        
   </p>
   <p> error: 'name must be unique' </p>
 <h1><b>Info</b></h1>
 <p>PhoneBook has info for two people <br />
 Mon June 29 2026 11:46:45 GMT+0220 (EASTERN EUROPEAN TIME)</p>
 <p>Server running on port 3001 <br />
 POST /api/persons 200 61 - 4.896 ms "name" : "Liisa Marttinen" , "Number" : "040 - 243563"  </p>
 <h1><b>Passwords and Outputs</b></h1>
 <p>node mongo.js yourpassword Anna 040-1234556</p>
 <p>node mongo.js yourpassword "Arto Vihavainen" 045-1232456</p>
 <p>added Anna number 040-1234556 to phonebook</p>
 <p>node mongo.js yourpassword</p>
 <p>
  Phonebook: <br />
Anna 040-1234556  <br />
Arto Vihavainen 045-1232456  <br />
Ada Lovelace 040-1231236  <br />
 </p>
{/*wc  
  Person
  .find({})
  .then(persons=> {
    // ...
  })
mongoose.connection.close()*/ }
{/*cc 
Person
  .find({})
  .then(persons=> {
    // ...
  })
mongoose.connection.close() */ }
{/* cp  
Person
  .find({})
  .then(persons=> {
    // ...
    mongoose.connection.close()
  }) */}
  <h1>Database</h1>
        <p>
      "id": "1", <br />
      "name": "Arto Hellas", <br />
      "number": "040-123456" <br />
  <br />
      "id": "2", <br />
      "name": "Ada Lovelace", <br />
      "number": "39-44-5323523" <br />
   <br />
      "id": "3", <br />
      "name": "Dan Abramov",  <br />
      "number": "12-43-234345"<br />
   <br />
      "id": "4", <br />
      "name": "Mary Poppendieck", <br />
      "number": "39-23-6423122" <br />
        
   </p>
   <p> error: 'name must be unique' </p>
 <p>PhoneBook has info for two people <br />
 Mon June 29 2026 11:46:45 GMT+0220 (EASTERN EUROPEAN TIME)</p>
 <p>Server running on port 3001 <br />
 POST /api/persons 200 61 - 4.896 ms "name" : "Liisa Marttinen" , "Number" : "040 - 243563"  </p>
 <p>node mongo.js yourpassword Anna 040-1234556</p>
 <p>node mongo.js yourpassword "Arto Vihavainen" 045-1232456</p>
 <p>added Anna number 040-1234556 to phonebook</p>
 <p>node mongo.js yourpassword</p>
 <p>
  Phonebook: <br />
Anna 040-1234556  <br />
Arto Vihavainen 045-1232456  <br />
Ada Lovelace 040-1231236  <br />
 </p>
 <h1>Lint configuration</h1>
 <h3>The code for eslint is :</h3>
 <p>
import js from '@eslint/js' <br/>
import globals from 'globals' <br/>
import reactHooks from 'eslint-plugin-react-hooks' <br/>
import reactRefresh from 'eslint-plugin-react-refresh'<br/>
// eslint-disable-next-line no-undef<br/>
import  defineConfig, globalIgnores  from 'eslint/config'<br/>
export default defineConfig<br/>
  globalIgnores'dist',<br/>
    files: '**/*.js,jsx',<br/>
    extends: <br/>
      js.configs.recommended,<br/>
      reactHooks.configs.flat.recommended,<br/>
      reactRefresh.configs.vite,<br/>
    languageOptions:<br/>
      globals: globals.browser,<br/>
      parserOptions:  ecmaFeatures: jsx: true 
 </p>
 <p classNme="ter">OKAY <br/> THE END OF PROJECT</p>
    </div>

  
  )
};

export default App
